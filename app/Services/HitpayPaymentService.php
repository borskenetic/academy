<?php

namespace App\Services;

use App\Models\Application;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use RuntimeException;

/**
 * HitPay hosted checkout for paid institutions.
 *
 * Flow: lead saved -> payment request created -> customer pays on HitPay
 * -> HitPay sends payment_request.completed webhook -> application marked paid.
 * The browser redirect back to the school site is informational only; the
 * signed webhook is the source of truth.
 */
class HitpayPaymentService
{
    public const STATUS_PENDING = 'pending';
    public const STATUS_PAID = 'paid';
    public const STATUS_FAILED = 'failed';

    public function requiresPayment(?string $institutionCode): bool
    {
        return $institutionCode !== null
            && config("payments.institutions.{$institutionCode}") !== null;
    }

    /**
     * Create a HitPay payment request and return its hosted checkout URL.
     *
     * @throws RuntimeException when configuration is missing or HitPay rejects the request.
     */
    public function createCheckout(Application $application): string
    {
        $settings = $this->settingsFor((string) $application->institution_code);
        $apiKey = (string) config('services.hitpay.api_key');
        $origin = rtrim((string) $settings['return_origin'], '/');

        if ($apiKey === '' || $origin === '') {
            throw new RuntimeException('HitPay is not configured for this institution.');
        }

        $amount = (float) $settings['amount'];
        $currency = strtoupper((string) $settings['currency']);
        $reference = Str::lower($application->institution_code).'_'.$application->id.'_'.Str::lower(Str::random(10));

        $payload = array_filter([
            'amount' => number_format($amount, 2, '.', ''),
            'currency' => $currency,
            'email' => $application->email ?: null,
            'name' => trim($application->first_name.' '.$application->last_name) ?: 'Learner',
            'phone' => $this->toE164((string) $application->mobile_number),
            'purpose' => Str::limit("Course enrollment: {$application->course_title}", 250, ''),
            'reference_number' => $reference,
            // HitPay appends reference + status query args to this URL after payment.
            'redirect_url' => $origin.'/',
            'allow_repeated_payments' => 'false',
            'send_email' => 'false',
            'send_sms' => 'false',
        ], fn ($value) => $value !== null && $value !== '');

        // HitPay expects form-urlencoded bodies plus X-Requested-With for this endpoint.
        $response = Http::asForm()
            ->withHeaders([
                'X-BUSINESS-API-KEY' => $apiKey,
                'X-Requested-With' => 'XMLHttpRequest',
                'Accept' => 'application/json',
            ])
            ->timeout(20)
            ->post(rtrim((string) config('services.hitpay.base_url'), '/').'/v1/payment-requests', $payload);

        if ($response->failed()) {
            Log::error('HitPay payment request creation failed', [
                'application_id' => $application->id,
                'status' => $response->status(),
                'body' => $response->json() ?? $response->body(),
            ]);

            throw new RuntimeException('Payment provider rejected the checkout request.');
        }

        $requestId = $response->json('id');
        $checkoutUrl = $response->json('url');

        if (! is_string($requestId) || $requestId === '' || ! is_string($checkoutUrl) || $checkoutUrl === '') {
            throw new RuntimeException('Payment provider returned an incomplete checkout session.');
        }

        $application->forceFill([
            'payment_status' => self::STATUS_PENDING,
            'payment_amount' => $amount,
            'payment_currency' => $currency,
            'payment_reference' => $reference,
            'provider_session_id' => $requestId,
            'payment_url' => $checkoutUrl,
        ])->save();

        return $checkoutUrl;
    }

    /**
     * Verify the Hitpay-Signature header against the raw JSON body.
     *
     * Signature = HMAC-SHA256(raw body, webhook salt from Developers > Webhooks).
     */
    public function isValidSignature(string $rawBody, ?string $header): bool
    {
        $salt = (string) config('services.hitpay.webhook_salt');

        if ($salt === '' || $header === null || $header === '') {
            return false;
        }

        $computed = hash_hmac('sha256', $rawBody, $salt);

        return hash_equals($computed, $header);
    }

    /**
     * Apply a verified HitPay webhook payload. Unknown references are ignored.
     *
     * @param  array<string, mixed>  $payload
     */
    public function handleWebhook(array $payload): void
    {
        $status = strtolower((string) ($payload['status'] ?? ''));

        if ($status !== 'completed') {
            return;
        }

        $reference = $payload['reference_number'] ?? null;

        if (! is_string($reference) || $reference === '') {
            return;
        }

        $application = Application::query()->where('payment_reference', $reference)->first();

        if (! $application) {
            Log::warning('HitPay event received for unknown reference', [
                'reference_number' => $reference,
                'payment_request_id' => $payload['id'] ?? null,
            ]);

            return;
        }

        $this->markPaid($application, $payload);
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function markPaid(Application $application, array $payload): void
    {
        if ($application->payment_status === self::STATUS_PAID) {
            return; // Webhooks can be delivered more than once.
        }

        if (($payload['id'] ?? null) !== $application->provider_session_id) {
            Log::warning('HitPay completion ignored: payment request id mismatch', [
                'application_id' => $application->id,
            ]);

            return;
        }

        $amountMatches = isset($payload['amount'])
            && abs((float) $payload['amount'] - (float) $application->payment_amount) < 0.005;
        $currencyMatches = strtoupper((string) ($payload['currency'] ?? ''))
            === strtoupper((string) $application->payment_currency);

        if (! $amountMatches || ! $currencyMatches) {
            Log::warning('HitPay completion ignored: amount or currency mismatch', [
                'application_id' => $application->id,
                'amount' => $payload['amount'] ?? null,
                'currency' => $payload['currency'] ?? null,
            ]);

            return;
        }

        $payments = collect($payload['payments'] ?? []);
        $succeeded = $payments->first(
            fn ($payment) => strtolower((string) ($payment['status'] ?? '')) === 'succeeded'
        );

        $application->forceFill([
            'payment_status' => self::STATUS_PAID,
            'provider_payment_id' => $succeeded['id'] ?? $application->provider_payment_id,
            'paid_at' => now(),
        ])->save();
    }

    /**
     * @return array{amount: float|int|string, currency: string, return_origin: ?string}
     */
    private function settingsFor(string $institutionCode): array
    {
        $settings = config("payments.institutions.{$institutionCode}");

        if (! is_array($settings)) {
            throw new RuntimeException("No payment settings for institution [{$institutionCode}].");
        }

        return $settings;
    }

    /**
     * Convert Philippine mobile formats (09XXXXXXXXX, 639XXXXXXXXX, +639XXXXXXXXX) to E.164.
     */
    private function toE164(string $raw): ?string
    {
        $digits = preg_replace('/\D+/', '', $raw) ?? '';

        if (preg_match('/^09\d{9}$/', $digits)) {
            return '+63'.substr($digits, 1);
        }

        if (preg_match('/^639\d{9}$/', $digits)) {
            return '+'.$digits;
        }

        return null;
    }
}
