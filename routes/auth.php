<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\ConfirmablePasswordController;
use App\Http\Controllers\Auth\EmailVerificationNotificationController;
use App\Http\Controllers\Auth\EmailVerificationPromptController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\VerifyEmailController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\BikeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\RazorpayController;

Route::middleware('guest')->group(function () {
    Route::get('register', [RegisteredUserController::class, 'create'])
        ->name('register');

    Route::post('register', [RegisteredUserController::class, 'store']);

    Route::get('login', [AuthenticatedSessionController::class, 'create'])
        ->name('login');

    Route::post('login', [AuthenticatedSessionController::class, 'store']);

    Route::get('forgot-password', [PasswordResetLinkController::class, 'create'])
        ->name('password.request');

    Route::post('forgot-password', [PasswordResetLinkController::class, 'store'])
        ->name('password.email');

    Route::get('reset-password/{token}', [NewPasswordController::class, 'create'])
        ->name('password.reset');

    Route::post('reset-password', [NewPasswordController::class, 'store'])
        ->name('password.store');
});
//Route::middleware(['auth', 'admin'])->group(function () {});
/*Route::middleware('auth',)->group(function () {

*/
//Route::prefix('admin')
//    ->middleware(['auth', 'admin'])
//    ->group(function () {
//    Route::get('verify-email', EmailVerificationPromptController::class)
//        ->name('verification.notice');
//
//    Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)
//        ->middleware(['signed', 'throttle:6,1'])
//        ->name('verification.verify');
//
//    Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
//        ->middleware('throttle:6,1')
//        ->name('verification.send');
//
//    Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])
//        ->name('password.confirm');
//
//    Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);
//
//    Route::put('password', [PasswordController::class, 'update'])->name('password.update');
//
//    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])
//        ->name('admin.logout');
//
////    Route::post('category', [CategoryController::class, 'store'])->name('store.category');
//    Route::get('/category', [CategoryController::class, 'index'])->name('category.index');
//
//    Route::get('add-category',function (){
//        return Inertia::render('Auth/AddCategory');
//    });
//    Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
//
//    Route::delete('/categories/{id}', [CategoryController::class, 'destroy'])->name('categories.destroy');
//
//    //Brands
//
//
//    Route::get('add-brands', function () {
//        return Inertia::render('Auth/AddBrands');
//    });
//
//// Brands Routes
//    Route::get('/brands', [BrandController::class, 'index'])->name('brands');
//    Route::post('/brands', [BrandController::class, 'store'])->name('brands.store');
//    Route::delete('/brands/{id}', [BrandController::class, 'destroy'])->name('brands.destroy');
//
//    //Bike
//    Route::get('add-bikes', function () {
//        return Inertia::render('Auth/AddBikes');
//    });
//    Route::get('/bikes', [BikeController::class, 'index'])->name('bikes');
//    Route::post('/bikes', [BikeController::class, 'store'])->name('bikes.store');
//    Route::delete('/bikes/{id}', [BikeController::class, 'destroy'])->name('bikes.destroy');
//});

Route::post('admin/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->name('admin.logout');
// common for all authenticated users
Route::middleware(['auth'])->group(function () {
    Route::get('/track-order', function () {
    return Inertia::render('public_site/TrackOrder')->name('track.order');
});
Route::get('/checkout/payment/success', function () {
    return Inertia::render('public_site/TrackOrder');
})->name('payment.success'); // ✅ ঠিক জায়গায়



    Route::get('/checkout/address', [PaymentController::class, 'address'])->name('checkout.address');
    Route::get('/checkout/add-address', fn() => Inertia::render('public_site/AddAddress'))->name('checkout.add-address');
    Route::post('/checkout/save-address', [PaymentController::class, 'saveAddress'])->name('checkout.save-address');





    Route::get('verify-email', EmailVerificationPromptController::class)->name('verification.notice');

    Route::get('verify-email/{id}/{hash}', VerifyEmailController::class)
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    Route::post('email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
        ->middleware('throttle:6,1')
        ->name('verification.send');

    Route::get('confirm-password', [ConfirmablePasswordController::class, 'show'])->name('password.confirm');
    Route::post('confirm-password', [ConfirmablePasswordController::class, 'store']);
    Route::put('password', [PasswordController::class, 'update'])->name('password.update');
    Route::get('/checkout/payment', [CheckoutController::class, 'payment'])
    ->name('checkout.payment');
});
