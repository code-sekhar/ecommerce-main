<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $subcategories = Category::with('parent')
        ->whereNotNull('parent_id')
        ->get();
        $categories = Category::with('children')
            ->whereNull('parent_id') // only main category
            ->latest()
            ->paginate(10)
            ->through(function ($category) {

                // parent image
                $category->image_url = $category->image
                    ? asset('storage/' . $category->image)
                    : asset('img/default.png');

                //  children image add
                $category->children->map(function ($child) {
                    $child->image_url = $child->image
                        ? asset('storage/' . $child->image)
                        : asset('img/default.png');
                    return $child;
                });

                return $category;
            });

        return inertia('Auth/Category', [
            'categories' => $categories,
            'subcategories' => $subcategories
        ]);
    }
    // public function index()
    // {



        // $categories = Category::latest()->paginate(10)->through(function ($category) {
        //     $category->image_url = $category->image
        //         ? asset('storage/' . $category->image)
        //         : asset('img/default.png');
        //     return $category;
        // });

        // return inertia('Auth/Category', [
        //     'categories' => $categories
        // ]);
    // }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try{
            $request->validate([
                'name' => 'required|unique:categories,name',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp',
            ]);
            $imagePath = null;
            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('categories', 'public');
            }
            $category = Category::create([
                'name' => $request->name,
                'image' => $imagePath,
                'slug' => Str::slug($request->name),
            ]);
            //return response()->json($category);
            return redirect()->route('admin.categories.index')->with('success', 'Category created successfully!');
        }catch (Exception $exception){
            return response()->json([
                'message' => $exception->getMessage(),
            ]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {

    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Category $category)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Category $category)
    {
        $request->validate([
            'name' => 'required|unique:categories,name,' . $category->id,
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp',
            'status' => 'required|in:active,inactive',
        ]);

        $imagePath = $category->image;

        if ($request->hasFile('image')) {

            // পুরানো image delete
            if ($category->image && Storage::disk('public')->exists($category->image)) {
                Storage::disk('public')->delete($category->image);
            }

            $imagePath = $request->file('image')->store('categories', 'public');
        }

        $category->update([
            'name' => $request->name,
            'slug' => Str::slug($request->name) . '-' . $category->id,
            'image' => $imagePath,
            'status' => $request->status,
        ]);

        return back()->with('success', 'Updated!');
    }
//     public function update(Request $request, Category $category)
// {
//     try {
//         $request->validate([
//             'name' => 'required|unique:categories,name,' . $category->id,
//             'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp',
//             'status' => 'required|in:active,inactive',
//         ]);

//         $imagePath = $category->image;

//         // যদি নতুন image আসে
//         if ($request->hasFile('image')) {

//             // পুরানো image delete
//             if ($category->image && Storage::disk('public')->exists($category->image)) {
//                 Storage::disk('public')->delete($category->image);
//             }

//             $imagePath = $request->file('image')->store('categories', 'public');
//         }

//         $category->update([
//             'name' => $request->name,
//             'slug' => Str::slug($request->name) . '-' . $category->id, // unique fix
//             'image' => $imagePath,
//             'status' => $request->status,
//         ]);

//         return redirect()->back()->with('success', 'Category updated successfully!');
//     } catch (Exception $e) {
//         return back()->with('error', $e->getMessage());
//     }
// }

    /**
     * Remove the specified resource from storage.
     */
    // public function destroy($id)
    // {

    //     $category = Category::findOrFail($id);

    //     if ($category->image && Storage::disk('public')->exists($category->image)) {
    //         Storage::disk('public')->delete($category->image);
    //     }

    //     $category->delete();

    //     return redirect()->back()->with('success', 'Category deleted successfully.');
    // }
    public function destroy($id)
    {
        $category = Category::with('children')->findOrFail($id);

        // Parent image delete
        if ($category->image && Storage::disk('public')->exists($category->image)) {
            Storage::disk('public')->delete($category->image);
        }

        // Children image delete
        foreach ($category->children as $child) {
            if ($child->image && Storage::disk('public')->exists($child->image)) {
                Storage::disk('public')->delete($child->image);
            }
        }

        $category->delete(); // cascade auto delete

        return redirect()->back()->with('success', 'Category deleted successfully.');
    }

}
