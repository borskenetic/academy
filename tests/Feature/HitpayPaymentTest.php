<?php

namespace Tests\Feature;

use App\Models\Application;
use App\Services\HitpayPaymentService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class HitpayPaymentTest extends TestCase
{
    use RefreshDatabase;

    private const WEBHOOK_SALT = 'hitpay_test_webhook_salt';
    private const REQUEST_ID = '90f28b43-2cff-4f86-a29e-15697424b3e7';
    private const CHECKOUT_URL = 'https://securecheckout.sandbox.hit-pay.com/payment-request/@test/90f28b43/checkout';

    protected function setUp(): void
    {
        parent::setUp();

        config([
            'services.hitpay.base_url' => 'https://api.sandbox.hit-pay.com',
            'services.hitpay.api_key' => 'hitpay_test_api_key',
            'services.hitpay.webhook_salt' => self::WEBHOOK_SALT,
            'payments.institutions.earist.amount' => 850,
            'payments.institutions.earist.currency' => 'PHP',
            'payments.institutions.earist.return_origin' => 'https://earistacademy.pantas.org',
        ]);
    }

    private function earistLead(array $overrides = []): array
    {
        return array_merge([
            'institution' => 'earist',
            'institution_name' => 'Eulogio Amang Rodriguez Institute of Science and Technology',
            'first_name' => 'Juan',
            'last_name' => 'Dela Cruz',
            'email' => 'juan@earist.edu.ph',
            'mobile_number' => '09171234567',
            'course_title' => 'Introduction to Generative AI',
            'course_slug' => 'introduction-to-generative-ai',
            'source_origin' => 'http://localhost:5176',
            'website' => '',
        ], $overrides);
    }

    private function fakePaymentRequest(): void
    {
        Http::fake([
            'api.sandbox.hit-pay.com/v1/payment-requests' => Http::response([
                'id' => self::REQUEST_ID,
                'amount' => '850.00',
                'currency' => 'PHP',
                'status' => 'pending',
                'url' => self::CHECKOUT_URL,
            ], 200),
        ]);
    }

    private function pendingEaristApplication(): Application
    {
        $application = Application::create([
            'name' => 'Juan Dela Cruz',
            'first_name' => 'Juan',
            'last_name' => 'Dela Cruz',
            'email' => 'juan@earist.edu.ph',
            'institution_code' => 'earist',
            'institution_name' => 'Eulogio Amang Rodriguez Institute of Science and Technology',
            'mobile_number' => '09171234567',
            'course_title' => 'Introduction to Generative AI',
            'status' => 'submitted',
            'payment_status' => HitpayPaymentService::STATUS_PENDING,
            'payment_amount' => 850,
            'payment_currency' => 'PHP',
            'provider_session_id' => self::REQUEST_ID,
        ]);

        // Reference includes the row id, so it is set after the insert.
        $application->forceFill(['payment_reference' => 'earist_'.$application->id.'_abc123'])->save();

        return $application;
    }

    private function completedPayload(Application $application, string $amount = '850.00', string $currency = 'PHP'): array
    {
        return [
            'id' => self::REQUEST_ID,
            'name' => 'Juan Dela Cruz',
            'email' => 'juan@earist.edu.ph',
            'amount' => $amount,
            'currency' => $currency,
            'status' => 'completed',
            'reference_number' => $application->payment_reference,
            'payments' => [[
                'id' => 'pay_hitpay_1',
                'status' => 'succeeded',
                'amount' => $amount,
                'currency' => strtolower($currency),
                'payment_type' => 'card',
            ]],
        ];
    }

    /**
     * Send a webhook signed the way HitPay signs it: HMAC-SHA256 of the raw JSON body.
     */
    private function postSignedWebhook(array $payload, string $salt = self::WEBHOOK_SALT)
    {
        $body = json_encode($payload, JSON_THROW_ON_ERROR);
        $signature = hash_hmac('sha256', $body, $salt);

        return $this->call(
            'POST',
            '/api/hitpay/webhook',
            [],
            [],
            [],
            [
                'CONTENT_TYPE' => 'application/json',
                'HTTP_ACCEPT' => 'application/json',
                'HTTP_HITPAY_SIGNATURE' => $signature,
            ],
            $body
        );
    }

    public function test_earist_registration_creates_a_hitpay_payment_request(): void
    {
        $this->fakePaymentRequest();

        $this->postJson('/api/skillsoft-leads', $this->earistLead())
            ->assertCreated()
            ->assertJsonPath('payment_url', self::CHECKOUT_URL);

        Http::assertSent(function ($request) {
            return $request->url() === 'https://api.sandbox.hit-pay.com/v1/payment-requests'
                && $request->hasHeader('X-BUSINESS-API-KEY', 'hitpay_test_api_key')
                && $request->hasHeader('X-Requested-With', 'XMLHttpRequest')
                && $request['amount'] === '850.00'
                && $request['currency'] === 'PHP'
                && $request['redirect_url'] === 'https://earistacademy.pantas.org/'
                && $request['phone'] === '+639171234567'
                && $request['send_sms'] === 'false'
                && str_starts_with($request['reference_number'], 'earist_');
        });

        $this->assertDatabaseHas('applications', [
            'institution_code' => 'earist',
            'payment_status' => HitpayPaymentService::STATUS_PENDING,
            'provider_session_id' => self::REQUEST_ID,
            'payment_url' => self::CHECKOUT_URL,
        ]);
    }

    public function test_client_cannot_override_the_price_or_return_origin(): void
    {
        $this->fakePaymentRequest();

        $this->postJson('/api/skillsoft-leads', $this->earistLead([
            'amount' => 1,
            'redirect_url' => 'https://evil.example',
            'source_origin' => 'https://evil.example',
        ]))->assertCreated();

        Http::assertSent(fn ($request) => $request['amount'] === '850.00'
            && $request['redirect_url'] === 'https://earistacademy.pantas.org/');
    }

    public function test_other_institutions_stay_free_and_never_call_hitpay(): void
    {
        Http::fake();

        $this->postJson('/api/skillsoft-leads', $this->earistLead([
            'institution' => 'lcc',
            'institution_name' => 'Legacy College of Compostela',
            'email' => 'ada@legacycollege.edu.ph',
        ]))->assertCreated()
            ->assertJsonPath('payment_url', null);

        Http::assertNothingSent();
        $this->assertDatabaseHas('applications', [
            'institution_code' => 'lcc',
            'payment_status' => null,
        ]);
    }

    public function test_hitpay_failure_keeps_the_registration_and_returns_an_error(): void
    {
        Http::fake(['api.sandbox.hit-pay.com/*' => Http::response(['message' => 'Invalid'], 422)]);

        $this->postJson('/api/skillsoft-leads', $this->earistLead())
            ->assertStatus(502)
            ->assertJsonPath('ok', false);

        $this->assertDatabaseHas('applications', [
            'institution_code' => 'earist',
            'email' => 'juan@earist.edu.ph',
            'payment_status' => HitpayPaymentService::STATUS_FAILED,
        ]);
    }

    public function test_missing_return_origin_fails_safely_without_calling_hitpay(): void
    {
        config(['payments.institutions.earist.return_origin' => null]);
        Http::fake();

        $this->postJson('/api/skillsoft-leads', $this->earistLead())->assertStatus(502);

        Http::assertNothingSent();
    }

    public function test_webhook_rejects_missing_or_wrong_signatures(): void
    {
        $application = $this->pendingEaristApplication();
        $payload = $this->completedPayload($application);

        $this->postJson('/api/hitpay/webhook', $payload)->assertUnauthorized();

        $this->postSignedWebhook($payload, 'wrong_salt')->assertUnauthorized();

        $this->assertSame(HitpayPaymentService::STATUS_PENDING, $application->refresh()->payment_status);
    }

    public function test_verified_completed_event_marks_the_application_paid_once(): void
    {
        $application = $this->pendingEaristApplication();
        $payload = $this->completedPayload($application);

        $this->postSignedWebhook($payload)->assertOk();

        $application->refresh();
        $this->assertSame(HitpayPaymentService::STATUS_PAID, $application->payment_status);
        $this->assertSame('pay_hitpay_1', $application->provider_payment_id);
        $this->assertNotNull($application->paid_at);
        $firstPaidAt = $application->paid_at;

        // A duplicate delivery must not change the record.
        $this->postSignedWebhook($payload)->assertOk();

        $application->refresh();
        $this->assertSame(HitpayPaymentService::STATUS_PAID, $application->payment_status);
        $this->assertEquals($firstPaidAt, $application->paid_at);
    }

    public function test_completed_event_with_wrong_amount_is_not_marked_paid(): void
    {
        $application = $this->pendingEaristApplication();

        $this->postSignedWebhook($this->completedPayload($application, '1.00'))->assertOk();

        $this->assertSame(HitpayPaymentService::STATUS_PENDING, $application->refresh()->payment_status);
        $this->assertNull($application->paid_at);
    }

    public function test_completed_event_for_a_different_request_is_ignored(): void
    {
        $application = $this->pendingEaristApplication();
        $payload = $this->completedPayload($application);
        $payload['id'] = '00000000-0000-0000-0000-000000000000';

        $this->postSignedWebhook($payload)->assertOk();

        $this->assertSame(HitpayPaymentService::STATUS_PENDING, $application->refresh()->payment_status);
    }

    public function test_non_completed_statuses_are_acknowledged_without_changes(): void
    {
        $application = $this->pendingEaristApplication();
        $payload = $this->completedPayload($application);
        $payload['status'] = 'pending';

        $this->postSignedWebhook($payload)->assertOk();

        $this->assertSame(HitpayPaymentService::STATUS_PENDING, $application->refresh()->payment_status);
    }
}
