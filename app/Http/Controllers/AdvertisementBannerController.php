<?php

namespace App\Http\Controllers;

use App\Models\AdvertisementBanner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;
use Illuminate\Support\Facades\File;

class AdvertisementBannerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function getAdvertisements()
    {
        return AdvertisementBanner::where('status', '1')
            ->orderBy('sort_order')
            ->get();
    }
    public function index()
    {
        $advertisements = AdvertisementBanner::latest()
            ->paginate(10);

        return Inertia::render(
            'Auth/Advertisement',
            [
                'advertisements' => $advertisements
            ]
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Auth/Advertisement/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([

            'title'=>'required',

            'image'=>'required|image',
            'youtube_url'=>'nullable|url'

        ]);
        $path = public_path('uploads/banner');

        if (!File::exists($path)) {
            File::makeDirectory($path, 0755, true);
        }

        $imageName = time().'.'.$request->image->extension();

        $request->image->move(public_path('uploads/banner'),$imageName);

        AdvertisementBanner::create([

            'title'=>$request->title,

            'subtitle'=>$request->subtitle,

            'offer_text'=>$request->offer_text,

            'youtube_url'=>$request->youtube_url,

            'button_link'=>$request->button_link,

            'sort_order'=>$request->sort_order,

            'status'=>$request->status,

            'image'=>'uploads/banner/'.$imageName

        ]);

         return redirect()
        ->route('admin.advertisement.index')
        ->with('success', 'Banner Added Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        return AdvertisementBanner::findOrFail($id);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(AdvertisementBanner $advertisement)
    {
           $advertisement->image_url = asset($advertisement->image);
            return Inertia::render(
            'Auth/Advertisement/EditAdvertisement',
            [
                'advertisement' => $advertisement
            ]
        );
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request,$id)
    {

        $banner=AdvertisementBanner::findOrFail($id);

        if($request->hasFile('image'))
        {

            if(file_exists(public_path($banner->image)))
            {
                unlink(public_path($banner->image));
            }

            $imageName=time().'.'.$request->image->extension();

            $request->image->move(public_path('uploads/banner'),$imageName);

            $banner->image='uploads/banner/'.$imageName;
        }

        $banner->title=$request->title;

        $banner->subtitle=$request->subtitle;

        $banner->offer_text=$request->offer_text;

        $banner->youtube_url=$request->youtube_url;

        $banner->button_link=$request->button_link;

        $banner->sort_order=$request->sort_order;

        $banner->status=$request->status;

        $banner->save();

        return redirect()
        ->route('admin.advertisement.index')
        ->with('success','Advertisement Updated Successfully');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $banner = AdvertisementBanner::findOrFail($id);

        if ($banner->image && file_exists(public_path($banner->image))) {
            unlink(public_path($banner->image));
        }

        $banner->delete();

        return redirect()
            ->route('admin.advertisement.index')
            ->with('success', 'Advertisement Deleted Successfully');
    }
}
