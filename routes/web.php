<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\BikeController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\OrderController;
use Illuminate\Http\Request;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Product;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Session;
use App\Http\Controllers\CartController;
use App\Http\Controllers\PaymentController;

use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\RazorpayController;
use App\Models\UsserAddress;
use App\Http\Controllers\InvoiceController;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Bike;
use App\Http\Controllers\HSNCodeController;
use App\Http\Controllers\BikeModelController;
use App\Http\Controllers\OfflineUserController;
use App\Http\Controllers\Frontend\CategoryPageController;
use App\Http\Controllers\AdvertisementBannerController;
Route::get('/', function () {
    $products = Product::latest()->take(8)->get();
    $brands = Brand::latest()->take(20)->get();
    //$categories = Category::latest()->take(20)->get();
    $categories = Category::with('children') ->whereNull('parent_id') ->get();
    $bikes = Bike::latest()->take(8)->get();
  //  $best_selling_products = Product::orderBy('sales_count', 'desc')->take(8)->get();
    $cartCount = session('cart') ? count(session('cart')) : 0;
    return Inertia::render('public_site/Home', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'products' => $products,
        'brands' => $brands,
        'categories' => $categories,
        'bikes' => $bikes,
        'cartCount' => $cartCount,
    ]);

});
Route::get('/cart', [CartController::class, 'index']);
Route::get(
    '/get/advertisement-banners',
    [AdvertisementBannerController::class, 'getAdvertisements']
);
//address



Route::get('/category/{slug}', [CategoryPageController::class, 'show']);
Route::post('/cart/add', [CartController::class, 'add'])->name('cart.add');

Route::get('/product', function (Request $request) {
    $brand = $request->query('brand'); // ?brand=Samsung থেকে brand নেবে
    $category = $request->query('category'); // ?category=Men থেকে category নেবে
    //$products = Product::query();
    $products = Product::with([
        'category:id,name,slug',
        'brand:id,name,slug'
    ]);
    $categories = Category::select('id', 'name', 'slug')->get();
     $brands = Brand::select('id', 'name', 'slug')->get();


    return Inertia::render('public_site/Product', [
        'brand' => $brand,
        'brands' => $brands,
        'category' => $category,
        'categories' => $categories,
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'products' => $products->get(),
    ]);
});


Route::get('/bike-model', function () {
    return Inertia::render('public_site/BikeModel');
});
Route::get('/privacy-policy', function () {
    return Inertia::render('public_site/PrivacyPolicy');
});
//TermsConditions
Route::get('/terms-conditions', function () {
    return Inertia::render('public_site/TermsConditions');
});
//ShippingDeliveryPolicy
Route::get('/shipping-delivery-policy', function () {
    return Inertia::render('public_site/ShippingDeliveryPolicy');
});
Route::get('/about-us', function () {
    return Inertia::render('public_site/AboutUs');
});
//RefundPolicy
Route::get('/refund-policy', function () {
    return Inertia::render('public_site/RefundPolicy');
});

// Route::get('/category/bike-accessories', function () {
//     return Inertia::render('public_site/categorypage/BikeAccessories');
// });
// Route::get('/category/bike-protection', function () {
//     return Inertia::render('public_site/categorypage/BikeProtection');
// });
// Route::get('/category/riding-gears', function () {
//     return Inertia::render('public_site/categorypage/RidingGears');
// });
// Route::get('/category/luggage-touring-setup', function () {
//     return Inertia::render('public_site/categorypage/LuggageTouringSetup');
// });
// Route::get('/category/performance-parts', function () {
//     return Inertia::render('public_site/categorypage/PerformanceParts');
// });
// Route::get('/category/lubrication-oil', function () {
//     return Inertia::render('public_site/categorypage/LubricationOil');
// });

Route::get('/product/{id}', [ProductController::class, 'show'])->name('products.show');
// Route::get('/product/{id}', function ($id) {
//     $product = [
//         'id' => 1,
//         'name' => 'Solace Asmi Ladies Jacket V3 Black Neon',
//         'description' => 'Choose your own adventure with Aventure.2...',
//         'rating' => 4.5,
//         'reviews' => 3221,
//         'price' => 7950,
//         'images' => [
//             'public/img/j1.png',
//             '../../../../public/img/j1.png',
//             '../../../../public/img/j1.png',
//         ],
//         'sizes' => ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
//     ];

//     return Inertia::render('public_site/ProductDetails', [
//         'product' => $product
//     ]);
// });

Route::middleware(['auth', 'admin'])->group(function () {

//    Route::put('/categories/{id}', [CategoryController::class, 'update']);
//    Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);
});


Route::middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/admin/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('admin.dashboard');

    Route::post(
        '/admin/products/import',
        [ProductController::class, 'import']
    )->name('admin.products.import');
//    Route::get('/admin', function () {
//        return Inertia::render('Admin/Dashboard');
//    });
    // Category
    Route::get('/admin/categories', [CategoryController::class, 'index'])->name('admin.categories.index');
    Route::get('/admin/add-categories', fn() => Inertia::render('Auth/AddCategory'))->name('admin.categories.create');
    Route::post('/admin/categories', [CategoryController::class, 'store'])->name('admin.categories.store');
    Route::delete('/admin/categories/{id}', [CategoryController::class, 'destroy'])->name('admin.categories.destroy');
    Route::post('/categories/{category}', [CategoryController::class, 'update'])
    ->name('admin.categories.update');
    Route::put('/brands/{brand}', [BrandController::class, 'update'])
    ->name('admin.brands.update');
    Route::put('/products/{product}', [ProductController::class, 'update'])
    ->name('admin.products.update');


    // Brands
    Route::get('/admin/brands', [BrandController::class, 'index'])->name('admin.brands.index');
    Route::get('/admin/add-brands', fn() => Inertia::render('Auth/AddBrands'))->name('admin.brands.create');
    Route::post('/admin/brands', [BrandController::class, 'store'])->name('admin.brands.store');
    Route::delete('/admin/brands/{id}', [BrandController::class, 'destroy'])->name('admin.brands.destroy');

    // Bikes
    Route::get('/admin/bikes', [BikeController::class, 'index'])->name('admin.bikes.index');
    Route::get('/admin/add-bikes', fn() => Inertia::render('Auth/AddBikes'))->name('admin.bikes.create');
    Route::post('/admin/bikes', [BikeController::class, 'store'])->name('admin.bikes.store');
    Route::delete('/admin/bikes/{id}', [BikeController::class, 'destroy'])->name('admin.bikes.destroy');

    //products
    Route::get('/admin/products', [ProductController::class, 'index'])->name('admin.products.index');
    Route::get('/admin/product-list', [ProductController::class, 'productlist'])->name('admin.products.product-list');
    Route::get('/admin/add-product', [ProductController::class, 'create'])->name('admin.products.index');
    //delete product
    Route::delete('/admin/products/{id}', [ProductController::class, 'destroy'])->name('admin.products.destroy');

    //list-customer
    Route::get('/admin/customer-list', function(){
        $listCustomer = UsserAddress::latest()->get();
        return response()->json(['listCustomer' => $listCustomer]);
    })->name('admin.customer.list');
   // Route::get('/admin/add-product', fn() => Inertia::render('Auth/AddProducts'))->name('admin.products.create');
    // Route::post('/admin/products', [ProductController::class, 'store'])->name('admin.products.store');
    Route::post('/admin/products/store', [ProductController::class, 'store'])
    ->name('admin.products.store');
    Route::get('/admin/products/{product}/edit', [ProductController::class, 'edit'])->name('admin.products.edit');
    Route::put('/admin/products/{product}', [ProductController::class, 'update'])->name('admin.products.update');
    Route::delete('/admin/products/{id}', [ProductController::class, 'destroy'])->name('admin.products.destroy');

    //Orders
    Route::get('/admin/order', [OrderController::class, 'index'])->name('admin.order.index');

    //Sales Report
    // Route::get('/admin/sales-report', [OrderController::class, 'salesReport'])->name('admin.sales.report');
    Route::get('/admin/create-sales', fn() => Inertia::render('Auth/CreateSale'))->name('admin.createsale.create');

    //Invoice
    Route::get('/admin/invoice', fn() => Inertia::render('Auth/Invoice'))->name('admin.invoice.index');

    Route::post("/admin/invoice-create",[InvoiceController::class,'invoiceCreate']);
    Route::get("/admin/invoice-select",[InvoiceController::class,'invoiceSelect']);
    Route::post("/admin/invoice-details",[InvoiceController::class,'InvoiceDetails']);
    Route::post("/admin/invoice-delete",[InvoiceController::class,'invoiceDelete']);

    //'hsn-codes', HSNCodeController::class
    Route::apiResource('/admin/hsn-codes', HSNCodeController::class);
    Route::get('/admin/hsn', fn() => Inertia::render('Auth/HSNManager'))->name('admin.hsn.index');

    Route::resource('/admin/bike-models', BikeModelController::class)->names('admin.bike-models');

    // Main CRUD
    Route::get('/admin/offline-users', [OfflineUserController::class, 'index']);
    Route::post('/admin/offline-user/store', [OfflineUserController::class, 'store']);
    Route::get('/admin/offline-user/{id}', [OfflineUserController::class, 'show']);
    Route::put('/admin/offline-user/update/{id}', [OfflineUserController::class, 'update']);
    Route::delete('/admin/offline-user/delete/{id}', [OfflineUserController::class, 'destroy']);

    // List API for React table
    Route::get('/customer-list', function () {
        return response()->json([
            'listCustomer' => App\Models\OfflineUser::orderBy('id', 'DESC')->get()
        ]);
    });
    Route::get('/admin/reports', fn() => Inertia::render('Auth/GstReports'))->name('admin.reports.index');
    Route::apiResource(
    'advertisement-banners',
    AdvertisementBannerController::class
);
Route::get(
    '/admin/advertisement',
    [AdvertisementBannerController::class,'index']
)->name('admin.advertisement.index');
Route::get(
    '/admin/advertisement/create',
    [AdvertisementBannerController::class,'create']
)->name('admin.advertisement.create');

Route::post(
    '/admin/advertisement',
    [AdvertisementBannerController::class,'store']
)->name('admin.advertisement.store');


Route::get(
    '/admin/advertisement/{advertisement}/edit',
    [AdvertisementBannerController::class, 'edit']
)->name('admin.advertisement.edit');

Route::put(
    '/admin/advertisement/{advertisement}',
    [AdvertisementBannerController::class, 'update']
)->name('admin.advertisement.update');

Route::delete(
    '/admin/advertisement/{advertisement}',
    [AdvertisementBannerController::class, 'destroy']
)->name('admin.advertisement.destroy');
});


Route::middleware(['auth', 'role:user'])->group(function () {
    Route::get('/user/dashboard', function () {
        return Inertia::render('public_site/Dashboard');
    })->name('user.dashboard');

    Route::post('/user/logout', [AuthenticatedSessionController::class, 'destroy'])
        ->name('user.logout');
});
//Route::middleware('auth')->group(function () {
//    Route::post('/user/logout', [AuthenticatedSessionController::class, 'destroy'])
//        ->name('user.logout');
//
//    Route::post('/admin/logout', [AuthenticatedSessionController::class, 'destroy'])
//        ->name('admin.logout');
//});


Route::prefix('admin')
    ->middleware(['auth', 'admin'])
    ->group(function () {
// Route::get('/checkout/payment/success/{order_code}', function ($order_code) {

//     return redirect()->route('track.order', [
//         'order_code' => $order_code
//     ]);

// })->name('payment.success');
Route::get('/track-order/{order_code}', [OrderController::class, 'track'])
    ->name('track.order');
//        // Category
//        Route::get('/category', [CategoryController::class, 'index'])->name('admin.category.index');
//        Route::get('add-category', fn() => Inertia::render('Auth/AddCategory'));
//        Route::post('/categories', [CategoryController::class, 'store'])->name('admin.categories.store');
//        Route::delete('/categories/{id}', [CategoryController::class, 'destroy'])->name('admin.categories.destroy');
//
//        // Brands
//        Route::get('add-brands', fn() => Inertia::render('Auth/AddBrands'));
//        Route::get('/brands', [BrandController::class, 'index'])->name('admin.brands.index');
//        Route::post('/brands', [BrandController::class, 'store'])->name('admin.brands.store');
//        Route::delete('/brands/{id}', [BrandController::class, 'destroy'])->name('admin.brands.destroy');
//
//        // Bikes
//        Route::get('add-bikes', fn() => Inertia::render('Auth/AddBikes'));
//        Route::get('/bikes', [BikeController::class, 'index'])->name('admin.bikes.index');
//        Route::post('/bikes', [BikeController::class, 'store'])->name('admin.bikes.store');
//        Route::delete('/bikes/{id}', [BikeController::class, 'destroy'])->name('admin.bikes.destroy');


    });





Route::get(
    '/admin/advertisement/{advertisement}/edit',
    [AdvertisementBannerController::class, 'edit']
)->name('admin.advertisement.edit');





Route::middleware('auth')->group(function () {
    Route::post('/razorpay/create', [PaymentController::class, 'create'])->name('razorpay.create');
    Route::post('/razorpay/verify', [PaymentController::class, 'verify'])->name('razorpay.verify');



    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
//     Route::post('/razorpay/create', [RazorpayController::class, 'createOrder'])->name('razorpay.create');
// Route::post('/razorpay/verify', [RazorpayController::class, 'verifyPayment'])->name('razorpay.verify');
});

require __DIR__.'/auth.php';
