<?php

namespace App\Http\Controllers;

use App\Models\Bike;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
class BikeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $bikes = Bike::latest()->paginate(10)->through(function ($bike) {
            $bike->image_url = $bike->image
                ? asset('storage/' . $bike->image)
                : asset('img/default.png');
            return $bike;
        });

        return inertia('Auth/Bike', [
            'bikes' => $bikes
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
                'name' => 'required|unique:bikes,name',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp',
            ]);
            $imagePath = null;
            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('bikes', 'public');
            }
            $bikes = Bike::create([
                'name' => $request->name,
                'image' => $imagePath,
                'slug' => Str::slug($request->name),
            ]);

            return redirect()->route('admin.bikes.index')->with('success', 'Bike created successfully!');
        }catch (Exception $exception){
            return response()->json([
                'message' => $exception->getMessage(),
            ]);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Bike $bike)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Bike $bike)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Bike $bike)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $bike = Bike::findOrFail($id);

        // যদি image থাকে তাহলে delete করবো
        if ($bike->image && Storage::disk('public')->exists($bike->image)) {
            Storage::disk('public')->delete($bike->image);
        }

        $bike->delete();

        return redirect()->back()->with('success', 'bikes deleted successfully.');
    }
}
