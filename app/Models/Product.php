<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'category_id','brand_id','bike_id','name','slug','short_description','description',
        'price','discount_price','stock','sizes','images','rating','status',
        'hsn_code_id','size_chart','images_gallery','colors','badge_icon','bike_models_id', 'is_banner'
    ];

    // protected $casts = [
    //     'sizes'          => 'array',
    //     'colors'         => 'array',
    //     'images_gallery' => 'array',
    //     'size_chart'     => 'array',
    //     // images is a single string path → DO NOT cast to array
    // ];
    protected $casts = [
        'sizes' => 'array',
        'colors' => 'array',
        'images' => 'array',
        'images_gallery' => 'array',
        'size_chart' => 'array',
    ];

    public function category() { return $this->belongsTo(Category::class); }
    public function brand()    { return $this->belongsTo(Brand::class); }
    public function bike()     { return $this->belongsTo(Bike::class); }
    public function hsn()      { return $this->belongsTo(HSNCode::class, 'hsn_code_id'); }
    public function bikeModel(){ return $this->belongsTo(BikeModel::class, 'bike_models_id'); }

}
