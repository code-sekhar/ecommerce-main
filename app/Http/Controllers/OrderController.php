<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\UsserAddress;
use App\Models\Order;
use App\Models\OrderItem;
use Inertia\Inertia;
class OrderController extends Controller
{
    public function index()
    {
        // $auth = User
         $orders = Order::with(['user', 'items'])
        ->orderByDesc('id')
        ->paginate(10);

        return Inertia::render('Auth/Order', [
            'orders' => $orders,
        ]);
        // return inertia('Auth/Order', [
        //     'orders' => 'orders data',
        // ]);
        //orders
       // return inertia('Auth/Order');
    }

    public function newindex()
    {
        $cart = session()->get('cart', []);
        return view('checkout.cart', compact('cart'));
    }

    public function track($order_code)
    {
        $order = Order::with([
            'items.product.category',
            'items.product.brand'
        ])
        ->where('order_code', $order_code)
        ->firstOrFail();

        return inertia('public_site/TrackOrder', [
            'order' => $order
        ]);
    }

    public function add(Request $request)
    {
        $product = Product::findOrFail($request->product_id);
        $cart = session()->get('cart', []);

        $cart[$product->id] = [
            'name' => $product->name,
            'price' => $product->price,
            'quantity' => ($cart[$product->id]['quantity'] ?? 0) + 1,
        ];

        session()->put('cart', $cart);
        return response()->json(['success' => true, 'message' => 'Added to cart']);
    }

    public function remove(Request $request)
    {
        $cart = session()->get('cart', []);
        unset($cart[$request->product_id]);
        session()->put('cart', $cart);
        return back();
    }
}
