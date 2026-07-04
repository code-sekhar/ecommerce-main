<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\HSNCode;

class HSNCodeController extends Controller
{
    public function index(Request $request)
    {
        $data = HSNCode::orderBy('hsn_code')->paginate(15);
        return response()->json($data);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'hsn_code' => 'required|unique:hsn_codes,hsn_code',
            'description' => 'nullable|string',
            'gst_rate' => 'nullable|numeric|between:0,100',
        ]);

        $hsn = HSNCode::create($validated);
        return response()->json($hsn, 201);
    }

    public function show(HSNCode $hsn_code)
    {
        return response()->json($hsn_code);
    }

    public function update(Request $request, HSNCode $hsn_code)
    {
        $validated = $request->validate([
            'hsn_code' => 'required|unique:hsn_codes,hsn_code,' . $hsn_code->id,
            'description' => 'nullable|string',
            'gst_rate' => 'nullable|numeric|between:0,100',
        ]);

        $hsn_code->update($validated);
        return response()->json($hsn_code);
    }

    public function destroy(HSNCode $hsn_code)
    {
        $hsn_code->delete();
        return response()->json(['message' => 'Deleted successfully']);
    }
}
