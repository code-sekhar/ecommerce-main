<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BrandController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $brands = Brand::latest()->paginate(10)->through(function ($brand) {
            $brand->image_url = $brand->image
                ? asset('storage/' . $brand->image)
                : asset('img/default.png');
            return $brand;
        });

        return inertia('Auth/Brands', [
            'brands' => $brands
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try{
            $request->validate([
                'name' => 'required|unique:brands,name',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp',
            ]);
            $imagePath = null;
            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('brands', 'public');
            }
            $brands = Brand::create([
                'name' => $request->name,
                'image' => $imagePath,
                'slug' => Str::slug($request->name),
            ]);

            return redirect()->route('admin.brands.index')->with('success', 'Brands created successfully!');
        }catch (Exception $exception){
            return response()->json([
                'message' => $exception->getMessage(),
            ]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Brand $brand)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Brand $brand)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Brand $brand)
    {
        try {
            $request->validate([
                'name' => 'required|unique:brands,name,' . $brand->id,
                'image' => 'nullable|image|mimes:jpeg,png,jpg,webp',
                'status' => 'required|in:active,inactive',
            ]);

            $imagePath = $brand->image;

            // image
            if ($request->hasFile('image')) {

                // image delete
                if ($brand->image && Storage::disk('public')->exists($brand->image)) {
                    Storage::disk('public')->delete($brand->image);
                }

                $imagePath = $request->file('image')->store('brands', 'public');
            }

            $brand->update([
                'name' => $request->name,
                'slug' => Str::slug($request->name) . '-' . $brand->id,
                'image' => $imagePath,
                'status' => $request->status,
            ]);

            return back()->with('success', 'Brand updated successfully!');
        } catch (Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $brand = Brand::findOrFail($id);

        // যদি image থাকে তাহলে delete করবো
        if ($brand->image && Storage::disk('public')->exists($brand->image)) {
            Storage::disk('public')->delete($brand->image);
        }

        $brand->delete();

        return redirect()->back()->with('success', 'Brand deleted successfully.');

    }
}
