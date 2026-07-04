<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bike extends Model
{
    protected $fillable = ['name', 'slug','image','status'];
    public function products()
    {
        return $this->hasMany(Product::class);
    }
}
