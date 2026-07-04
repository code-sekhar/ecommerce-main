<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class CheckoutController extends Controller
{
    public function payment()
    {
        return Inertia::render('public_site/Payment', [
            'totalAmount' => 1775.59 // এখানে dynamic amount পাঠাতে পারো
        ]);
    }

    public function success()
    {
        return Inertia::render('public_site/PaymentSuccess');
    }
}
