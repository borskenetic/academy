<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Paid Institutions
    |--------------------------------------------------------------------------
    |
    | Institutions listed here must complete an online payment (HitPay) after
    | submitting a Skillsoft registration. Keys are institution codes accepted
    | by the lead API. All other institutions keep the free registration flow.
    |
    | Amounts are set here on the server only; the client never sends a price.
    |
    */

    'institutions' => [
        'earist' => [
            // Amount in pesos. HitPay accepts decimal pesos (e.g. 850.00).
            'amount' => (float) env('PAYMENT_EARIST_FEE', 850),
            'currency' => 'PHP',
            // Public HTTPS origin of the EARIST site. Used for checkout return URLs.
            'return_origin' => env('PAYMENT_EARIST_RETURN_ORIGIN'),
        ],
    ],

];
