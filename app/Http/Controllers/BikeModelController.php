<?php

namespace App\Http\Controllers;

use App\Models\Bike;
use App\Models\BikeModel;
use Illuminate\Http\Request;

class BikeModelController extends Controller
{
     /**
     * Display a listing of bike models.
     */
    public function index()
    {
        $bikeModels = BikeModel::with('brand')
            ->latest()
            ->paginate(10)
            ->through(function ($model) {
                return [
                    'id' => $model->id,
                    'name' => $model->name,
                    'bike_model_code' => $model->bike_model_code,
                    'status' => $model->status,
                    'brand' => $model->brand,
                    'image_url' => $model->image ? asset('uploads/bike_models/' . $model->image) : null,
                ];
            });

        return inertia('Auth/BikeModels', [
            'bikeModels' => $bikeModels
        ]);
    }

    /**
     * Show Add Page
     */
    public function create()
    {
        return inertia('Auth/AddBikeModel', [
            'bikes' => Bike::where('status', 'active')->get(),
        ]);
    }

    /**
     * Store a new bike model.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'             => 'required|string|max:255',
            'bike_model_code'  => 'nullable|string|max:50',
            'status'           => 'required|in:active,inactive',
            'bikes_brand_id'   => 'nullable|exists:bikes,id',
            'image'            => 'nullable|image|mimes:png,jpg,jpeg,webp',
        ]);

        $imageName = null;

        if ($request->hasFile('image')) {
            $imageName = time() . '_' . $request->image->getClientOriginalName();
            $request->image->move(public_path('uploads/bike_models'), $imageName);
        }

        BikeModel::create([
            'name'            => $request->name,
            'bike_model_code' => $request->bike_model_code,
            'status'          => $request->status,
            'bikes_brand_id'  => $request->bikes_brand_id,
            'image'           => $imageName,
        ]);

        return back()->with('success', 'Bike model added successfully!');
    }

    /**
     * Edit Page.
     */
    public function edit($id)
    {
        $model = BikeModel::findOrFail($id);

        return inertia('Admin/BikeModels/EditBikeModel', [
            'model' => [
                'id' => $model->id,
                'name' => $model->name,
                'bike_model_code' => $model->bike_model_code,
                'status' => $model->status,
                'bikes_brand_id' => $model->bikes_brand_id,
                'image_url' => $model->image ? asset('uploads/bike_models/' . $model->image) : null,
            ],
            'bikes' => Bike::where('status', 'active')->get(),
        ]);
    }

    /**
     * Update bike model.
     */
    public function update(Request $request, $id)
    {
        $model = BikeModel::findOrFail($id);

        $request->validate([
            'name'             => 'required|string|max:255',
            'bike_model_code'  => 'nullable|string|max:50',
            'status'           => 'required|in:active,inactive',
            'bikes_brand_id'   => 'nullable|exists:bikes,id',
            'image'            => 'nullable|image|mimes:png,jpg,jpeg,webp|max:2048',
        ]);

        $imageName = $model->image;

        if ($request->hasFile('image')) {
            // old file delete
            if ($imageName && file_exists(public_path('uploads/bike_models/' . $imageName))) {
                unlink(public_path('uploads/bike_models/' . $imageName));
            }

            $imageName = time() . '_' . $request->image->getClientOriginalName();
            $request->image->move(public_path('uploads/bike_models'), $imageName);
        }

        $model->update([
            'name'            => $request->name,
            'bike_model_code' => $request->bike_model_code,
            'status'          => $request->status,
            'bikes_brand_id'  => $request->bikes_brand_id,
            'image'           => $imageName,
        ]);

        return back()->with('success', 'Bike model updated successfully!');
    }

    /**
     * Delete bike model.
     */
    public function destroy($id)
    {
        $model = BikeModel::findOrFail($id);

        if ($model->image && file_exists(public_path('uploads/bike_models/' . $model->image))) {
            unlink(public_path('uploads/bike_models/' . $model->image));
        }

        $model->delete();

        return back()->with('success', 'Bike model deleted successfully!');
    }
}
