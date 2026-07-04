<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Razorpay\Api\Api;

class RazorpayController extends Controller
{
    public function createOrder(Request $request)
    {
        $api = new Api(env('RAZORPAY_KEY_ID'), env('RAZORPAY_KEY_SECRET'));

        $order = $api->order->create([
            'receipt' => uniqid(),
            'amount' => $request->amount * 100, // amount in paise
            'currency' => 'INR',
        ]);

        return response()->json([
            'key' => env('RAZORPAY_KEY_ID'),
            'amount' => $request->amount,
            'order_id' => $order['id'],
        ]);
    }

    public function verifyPayment(Request $request)
    {
        $data = $request->all();

        // Normally, you'd verify signature here
        // Then save payment info to DB
        return response()->json(['success' => true]);
    }
}
