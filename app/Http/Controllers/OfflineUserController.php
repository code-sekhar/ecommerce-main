<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\OfflineUser;

class OfflineUserController extends Controller
{
    public function index()
    {
        //get all offline users
        $offlineUsers = OfflineUser::all();
        return response()->json($offlineUsers);
    }
    public function store(Request $request)
    {
        $request->validate([
            'owner_name' => 'nullable|string|max:255',
            'address' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'zip' => 'nullable|string|max:20',
            'phone' => 'nullable|string|max:20',
            'status' => 'in:active,inactive',
        ]);

        $offlineUser = OfflineUser::create($request->all());
        return response()->json($offlineUser, 201);
    }
    public function show($id)
    {
        $offlineUser = OfflineUser::findOrFail($id);
        return response()->json($offlineUser);
    }
    public function update(Request $request, $id)
    {
        $offlineUser = OfflineUser::findOrFail($id);

        $request->validate([
            'owner_name' => 'nullable|string|max:255',
            'address' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'state' => 'nullable|string|max:100',
            'zip' => 'nullable|string|max:20',
            'phone' => 'nullable|string|max:20',
            'status' => 'in:active,inactive',
        ]);

        $offlineUser->update($request->all());
        return response()->json($offlineUser);
    }
    public function destroy($id)
    {
        $offlineUser = OfflineUser::findOrFail($id);
        $offlineUser->delete();
        return response()->json(null, 201);
    }
}
