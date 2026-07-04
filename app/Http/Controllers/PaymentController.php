<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\UsserAddress;
use App\Models\Order;
use App\Models\OrderItem;
use Inertia\Inertia;
use Razorpay\Api\Api;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Auth;


class PaymentController extends Controller
{
  public function address()
    {
        $address = UsserAddress::where('user_id', auth()->id())->get();

        return Inertia::render('public_site/Address', [
            'address' => $address
        ]);
    }
//   public function saveAddress(Request $request)
//     {
//         $request->validate([
//             'owner_name' => 'required',
//             'address' => 'required',
//             'city' => 'required',
//             'state' => 'required',
//             'zip' => 'required',
//             'phone' => 'nullable',
//         ]);

//         UserAddress::updateOrCreate(
//             ['id' => $request->id],
//             [
//                 'user_id' => auth()->id(),
//                 'owner_name' => $request->owner_name,
//                 'address' => $request->address,
//                 'city' => $request->city,
//                 'state' => $request->state,
//                 'zip' => $request->zip,
//                 'phone' => $request->phone,
//             ]
//         );

//         return redirect()->route('checkout.address');
//     }

    public function addOrEditAddress($id = null){
        $address = $id ? UsserAddress::find($id) : null;

        return Inertia::render('public_site/AddAddress', [
            'address' => $address
        ]);
    }

    // Save address (both add and edit)
    public function saveAddress(Request $request){
        $request->validate([
            'owner_name' => 'required|string|max:255',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'state' => 'required|string|max:255',
            'zip' => 'required|string|max:20',
            'phone' => 'nullable|string|max:20',
        ]);

        UsserAddress::updateOrCreate(
            ['id' => $request->id],
            [
                'user_id' => auth()->id(),
                'owner_name' => $request->owner_name,
                'address' => $request->address,
                'city' => $request->city,
                'state' => $request->state,
                'zip' => $request->zip,
                'phone' => $request->phone,
            ]
        );

        return redirect()->route('checkout.address')->with('success', 'Address saved successfully.');
    }
//     public function create(Request $request)
// {
//     \Log::info('Razorpay ENV Keys', [
//         'key' => env('RAZORPAY_KEY'),
//         'secret' => env('RAZORPAY_SECRET'),
//     ]);

//     $api = new \Razorpay\Api\Api(
//         env('RAZORPAY_KEY'),
//         env('RAZORPAY_SECRET')
//     );

//     $order = $api->order->create([
//         'amount' => $request->amount * 100, // amount in paise
//         'currency' => 'INR',
//         'receipt' => 'order_rcptid_11',
//     ]);

//     return response()->json($order);
// }

     public function create(Request $request)
    {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:1',
            'discount' => 'nullable|numeric|min:0',
            'source' => 'nullable|string',
            'payment_method' => 'nullable|string', // card / upi / emi
        ]);

        //$api = new Api(env('RAZORPAY_KEY'), env('RAZORPAY_SECRET'));
        $api = new Api('rzp_test_RCQTxK3ppzOO6V', 'OtCi0zgqv6IrCzF45ewvxaV2');
        // Razorpay Order তৈরি
        $orderData = [
            'receipt'  => 'ORDER_' . uniqid(),
            'amount'   => $validated['amount'] * 100, // in paise
            'currency' => 'INR',
        ];

        $razorOrder = $api->order->create($orderData);

        // Session-এ temporarily data store
        Session::put('razor_order_data', [
            'amount' => $validated['amount'],
            'discount' => $validated['discount'] ?? 0,
            'source' => $validated['source'] ?? 'web',
            'payment_method' => $validated['payment_method'] ?? 'razorpay',
            'razorpay_order_id' => $razorOrder['id']
        ]);

        return response()->json([
            'order_id' => $razorOrder['id'],
            'amount'   => $validated['amount'],
            // 'key'      => env('RAZORPAY_KEY'),
            'key'      => 'rzp_test_RCQTxK3ppzOO6V',

        ]);
        // RazorpayPayment
        // return Inertia::render('public_site/RazorpayPayment', [
        //     'order' => $razorOrder,
        //     'amount' => $validated['amount'],
        //     'key' => 'rzp_test_RCQTxK3ppzOO6V' //env('RAZORPAY_KEY'),
        // ]);
    }

    /**
     * ✅ Step 2: Verify Signature & Save Order
     */
    public function verify(Request $request)
    {
        $razorData = Session::get('razor_order_data');

        if (!$razorData) {
            return response()->json(['error' => 'Session expired!'], 400);
        }

        $razorpayOrderId = $razorData['razorpay_order_id'];
        $razorpayPaymentId = $request->razorpay_payment_id ?? null;
        $razorpaySignature = $request->razorpay_signature ?? null;

        $signatureVerified = false;

        if ($razorpaySignature && $razorpayPaymentId) {
            $generatedSignature = hash_hmac(
                'sha256',
                $razorpayOrderId . '|' . $razorpayPaymentId,
                env('RAZORPAY_SECRET')
            );

            if ($generatedSignature === $razorpaySignature) {
                $signatureVerified = true;
            }
        }

        if ($signatureVerified) {
            //  Payment Successful → Save Order
            $order = Order::create([
                'user_id'        => Auth::id(),
                'order_code'     => strtoupper('ORD' . rand(100000, 999999)),
                'source'         => $razorData['source'],
                'status'         => 'completed',
                'payment_method' => $razorData['payment_method'],
                'total_amount'   => $razorData['amount'],
                'discount'       => $razorData['discount'],
                'final_amount'   => $razorData['amount'] - $razorData['discount'],
            ]);

            // (Optional) Cart → OrderItem table insert
            // if you store cart in session/local
            // foreach (Session::get('cart', []) as $item) {
            //     OrderItem::create([
            //         'order_id' => $order->id,
            //         'product_id' => $item['id'],
            //         'price' => $item['price'],
            //         'quantity' => $item['quantity'],
            //         'subtotal' => $item['price'] * $item['quantity'],
            //     ]);
            // }

            Session::forget('razor_order_data');

            return response()->json([
                'success' => true,
                 'message' => 'Payment verified successfully!',
                 'order_code' => $order->order_code
            ]);
        } else {
            // Payment Failed
            Order::create([
                'user_id'        => Auth::id(),
                'order_code'     => strtoupper('ORD' . rand(100000, 999999)),
                'source'         => $razorData['source'],
                'status'         => 'failed',
                'payment_method' => $razorData['payment_method'],
                'total_amount'   => $razorData['amount'],
                'discount'       => $razorData['discount'],
                'final_amount'   => $razorData['amount'] - $razorData['discount'],
            ]);

            Session::forget('razor_order_data');

            return response()->json(['error' => 'Payment verification failed!'], 400);
        }
    }
}
