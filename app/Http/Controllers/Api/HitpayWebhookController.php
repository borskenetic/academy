<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\HitpayPaymentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class HitpayWebhookController extends Controller
{
    public function handle(Request $request, HitpayPaymentService $payments): JsonResponse
    {
        // Verify against the raw body before parsing anything.
        $rawBody = $request->getContent();

        if (! $payments->isValidSignature($rawBody, $request->header('Hitpay-Signature'))) {
            return response()->json(['ok' => false, 'message' => 'Invalid signature.'], 401);
        }

        $payload = json_decode($rawBody, true);

        if (! is_array($payload)) {
            return response()->json(['ok' => false, 'message' => 'Malformed payload.'], 400);
        }

        $payments->handleWebhook($payload);

        // Respond 2xx for verified events so HitPay does not retry unknown references.
        return response()->json(['ok' => true]);
    }
}
