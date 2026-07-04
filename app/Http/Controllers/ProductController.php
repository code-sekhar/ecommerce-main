<?php



namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Bike;
use App\Models\HSNCode;
use App\Models\BikeModel;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use App\Imports\ProductsImport;
use Maatwebsite\Excel\Facades\Excel;
use Exception;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with(['category', 'brand', 'bike','hsn'])->latest()->paginate(10);
        return inertia('Auth/Products', ['products' => $products]);
    }

    public function productlist()
    {
        return response()->json(
            Product::with(['category', 'brand', 'bike', 'hsn'])->latest()->paginate(10)
        );
    }


public function show($id)
{
     $product = Product::with([
        'category:id,name',
        'brand:id,name',
        'bike',
        'hsn'
    ])->findOrFail($id);

    // Fix: ensure array
    $product->images_gallery = is_string($product->images_gallery)
        ? json_decode($product->images_gallery, true)
        : ($product->images_gallery ?? []);

    $product->size_chart = is_string($product->size_chart)
        ? json_decode($product->size_chart, true)
        : ($product->size_chart ?? []);

    $product->sizes = is_string($product->sizes)
        ? json_decode($product->sizes, true)
        : ($product->sizes ?? []);

    $relatedProducts = Product::with([
            'category:id,name',
            'brand:id,name'
        ])
        ->where('category_id', $product->category_id)
        ->where('id', '!=', $product->id)
        ->take(4)
        ->get();

    return inertia('public_site/ProductDetails', [
        'product' => $product,
        'relatedProducts' => $relatedProducts,
    ]);
}


    public function create()
    {
        return inertia('Auth/AddProducts', [
            'categories' => Category::with('parent')
            ->whereNotNull('parent_id')
            ->get(),

            'brands'     => Brand::all(),
            'bikes'      => Bike::all(),
            'hsnCodes'   => HSNCode::all(),
            'bikeModels' => BikeModel::all(),
        ]);
    }


    public function store(Request $request)
    {
        try {
            // validation (adjust rules if you need more fields required)
            $request->validate([
                'name'        => 'required|string|max:255',
                'price'       => 'required|numeric',
                'stock'       => 'integer|min:0',
                'category_id' => 'required|exists:categories,id',
                // hsn_code_id is nullable so we don't require exists unless you want to
            ]);

            // make slug (use provided slug if present)
            $slug = $request->slug ? Str::slug($request->slug) : Str::slug($request->name);
            $original = $slug;
            $i = 1;
            while (Product::where('slug', $slug)->exists()) {
                $slug = $original . '-' . $i++;
            }

            // --- main image ---
            $mainImagePath = null;
            if ($request->hasFile('image')) {
                $mainImagePath = $request->file('image')->store('products', 'public');
            }

            // --- gallery images ---
            $galleryPaths = [];
            if ($request->hasFile('images_gallery')) {
                foreach ($request->file('images_gallery') as $file) {
                    $galleryPaths[] = $file->store('products/gallery', 'public');
                }
            }

            // --- decode JSON strings safely ---
            $sizes = null;
            if ($request->filled('sizes')) {
                $sizes = json_decode($request->sizes, true);
                if (!is_array($sizes)) {
                    // fallback: if client accidentally sent comma string
                    $sizes = array_map('trim', explode(',', $request->sizes));
                }
            }

            $colors = null;
            if ($request->filled('colors')) {
                $colors = json_decode($request->colors, true);
                if (!is_array($colors)) {
                    $colors = array_map('trim', explode(',', $request->colors));
                }
            }

            $sizeChart = null;
            if ($request->filled('size_chart')) {
                $sizeChart = json_decode($request->size_chart, true);
                // optional: validate structure here
            }

            // --- prepare images value for DB ---
            // Some migrations expect images column to be JSON (array), some expect string.
            // Storing as JSON array is safe if model casts 'images' => 'array', otherwise convert later.
            $imagesForDb = $mainImagePath ? json_encode([$mainImagePath]) : null;

            // Create product
            $product = Product::create([
                'category_id'    => $request->category_id,
                'brand_id'       => $request->brand_id,
                'bike_id'        => $request->bike_id ?: null,
                'bike_models_id' => $request->bike_models_id ?: null,
                'hsn_code_id'    => $request->hsn_code_id ?: null,

                'name'            => $request->name,
                'slug'            => $slug,
                'short_description'=> $request->short_description,
                'description'      => $request->description,

                'price'           => $request->price,
                'discount_price'  => $request->discount_price ?: null,
                'stock'           => $request->stock,

                'sizes'           => $sizes,            // casted as array in model
                'colors'          => $colors,           // casted as array in model
                'size_chart'      => $sizeChart,        // casted as array in model

                'images'          => $imagesForDb,      // JSON array string (or null)
                'images_gallery'  => json_encode($galleryPaths), // JSON array string

                'badge_icon'      => $request->badge_icon ?: null,
                'rating'          => $request->rating ?: 0,
                'status'          => $request->status ?: 'active',
            ]);

            // If request is XHR/Inertia, return JSON
            // if ($request->wantsJson() || $request->ajax()) {
            //     return response()->json(['success' => true, 'product' => $product], 201);
            //    //  return redirect()->route('admin.products.index')->with('success', 'Category created successfully!');
            // }
            // return redirect()
            // ->route('admin.products.index')
            // ->with('success', 'Product added successfully');
            return back()->with('success', 'Product added successfully!');
            //return redirect()->route('admin.products.index')->with('success', 'Product added successfully');

        } catch (\Illuminate\Validation\ValidationException $ve) {
            // return validation errors cleanly
            if ($request->wantsJson() || $request->ajax()) {
                return response()->json(['errors' => $ve->errors()], 422);
            }
            return back()->withErrors($ve->errors())->withInput();
        } catch (Exception $e) {
            // log the exception so you can see server error
            Log::error('Product store error: '.$e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);

            if ($request->wantsJson() || $request->ajax()) {
                return response()->json(['error' => $e->getMessage()], 500);
            }
            return back()->with('error', $e->getMessage());
        }
    }
    public function edit(Product $product)
    {
        return inertia('Auth/AddProducts', [
            'product' => $product,

            'categories' => Category::with('parent')
                ->whereNotNull('parent_id')
                ->get(),

            'brands'     => Brand::all(),
            'bikes'      => Bike::all(),
            'hsnCodes'   => HSNCode::all(),
            'bikeModels' => BikeModel::all(),
        ]);
    }

    public function update(Request $request, Product $product)
    {
        try {
            $request->validate([
                'name'        => 'required|string|max:255',
                'price'       => 'required|numeric',
                'stock'       => 'integer|min:0',
                'category_id' => 'required|exists:categories,id',
                'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp',
            ]);

            // --- slug (keep unique, allow same for this id) ---
            $slug = $request->slug ? Str::slug($request->slug) : Str::slug($request->name);
            $original = $slug;
            $i = 1;
            while (
                Product::where('slug', $slug)
                    ->where('id', '!=', $product->id)
                    ->exists()
            ) {
                $slug = $original . '-' . $i++;
            }

            // --- MAIN IMAGE (replace) ---
            $mainImagePath = null;

            if ($request->hasFile('image')) {
                // delete old
                $oldImages = is_string($product->images)
                    ? json_decode($product->images, true)
                    : ($product->images ?? []);

                foreach ($oldImages ?? [] as $img) {
                    if ($img && Storage::disk('public')->exists($img)) {
                        Storage::disk('public')->delete($img);
                    }
                }

                $mainImagePath = $request->file('image')->store('products', 'public');
            } else {
                // keep existing
                $mainImagePath = is_string($product->images)
                    ? (json_decode($product->images, true)[0] ?? null)
                    : ($product->images[0] ?? null);
            }

            // --- GALLERY (append or replace if provided) ---
            $existingGallery = is_string($product->images_gallery)
                ? json_decode($product->images_gallery, true)
                : ($product->images_gallery ?? []);

            $galleryPaths = $existingGallery ?: [];

            if ($request->hasFile('images_gallery')) {
                // optional: delete old if you want full replace
                foreach ($existingGallery ?? [] as $img) {
                    if ($img && Storage::disk('public')->exists($img)) {
                        Storage::disk('public')->delete($img);
                    }
                }
                $galleryPaths = [];

                foreach ($request->file('images_gallery') as $file) {
                    $galleryPaths[] = $file->store('products/gallery', 'public');
                }
            }

            // --- JSON fields ---
            $sizes = null;
            if ($request->filled('sizes')) {
                $sizes = json_decode($request->sizes, true);
                if (!is_array($sizes)) {
                    $sizes = array_map('trim', explode(',', $request->sizes));
                }
            }

            $colors = null;
            if ($request->filled('colors')) {
                $colors = json_decode($request->colors, true);
                if (!is_array($colors)) {
                    $colors = array_map('trim', explode(',', $request->colors));
                }
            }

            $sizeChart = null;
            if ($request->filled('size_chart')) {
                $sizeChart = json_decode($request->size_chart, true);
            }

            // --- save ---
            $product->update([
                'category_id'     => $request->category_id,
                'brand_id'        => $request->brand_id ?: null,
                'bike_id'         => $request->bike_id ?: null,
                'bike_models_id'  => $request->bike_models_id ?: null,
                'hsn_code_id'     => $request->hsn_code_id ?: null,

                'name'            => $request->name,
                'slug'            => $slug,
                'short_description'=> $request->short_description,
                'description'     => $request->description,

                'price'           => $request->price,
                'discount_price'  => $request->discount_price ?: null,
                'stock'           => $request->stock,

                'sizes'           => $sizes,
                'colors'          => $colors,
                'size_chart'      => $sizeChart,

                'images'          => $mainImagePath ? json_encode([$mainImagePath]) : $product->images,
                'images_gallery'  => json_encode($galleryPaths),

                'badge_icon'      => $request->badge_icon ?: 'new',
                'rating'          => $request->rating ?: 0,
                'status'          => $request->status ?: 'active',
                'is_banner'       => $request->is_banner ?: 'no',
            ]);

            return back()->with('success', 'Product updated successfully!');

        } catch (\Illuminate\Validation\ValidationException $ve) {
            return back()->withErrors($ve->errors())->withInput();
        } catch (Exception $e) {
            Log::error('Product update error: '.$e->getMessage());
            return back()->with('error', $e->getMessage());
        }
    }






    public function destroy($id)
    {
        $product = Product::findOrFail($id);

        if ($product->images) {
            Storage::disk('public')->delete($product->images);
        }

        foreach (json_decode($product->images_gallery, true) ?? [] as $img) {
            Storage::disk('public')->delete($img);
        }

        $product->delete();

        return redirect()->back()->with('success', 'Product deleted successfully');
    }


    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls,csv'
        ]);

        Excel::import(
            new ProductsImport,
            $request->file('file')
        );

        return back()->with(
            'success',
            'Products imported successfully'
        );
    }
}
