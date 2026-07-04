<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class BikeModel extends Model
{
     use HasFactory;

    protected $table = 'bike_models';

    protected $fillable = [
        'name',
        'bike_model_code',
        'image',
        'bikes_brand_id',
        'status',
    ];

    public function brand()
    {
        return $this->belongsTo(Bike::class, 'bikes_brand_id');
    }
}
