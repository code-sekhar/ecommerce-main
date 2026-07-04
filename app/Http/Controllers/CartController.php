<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Support\Facades\Session;

class CartController extends Controller
{
    public function index()
    {
        $products = Product::latest()->take(3)->get();
        return inertia('public_site/Cart', [
            'cart' => Session::get('cart', []),
            'products' => $products,
        ]);
    }
// Cart
    public function add(Request $request)
    {
        $product = Product::findOrFail($request->product_id);
        $quantity = $request->quantity ?? 1;

        $cart = Session::get('cart', []);

        // যদি আগেই ওই প্রোডাক্ট থাকে, quantity update হবে
        if (isset($cart[$product->id])) {
            $cart[$product->id]['quantity'] += $quantity;
        } else {
            $cart[$product->id] = [
                'id' => $product->id,
                'name' => $product->name,
                'price' => $product->price,
                'image' => $product->image,
                'quantity' => $quantity,
            ];
        }

        Session::put('cart', $cart);

        return response()->json([
            'message' => 'Product added to cart successfully!',
            'cart_count' => count($cart),
        ]);
    }
}
