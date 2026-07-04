<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
   protected $fillable = ['name', 'slug', 'image', 'parent_id'];

    // Parent
    public function parent()
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    // Children
    public function children()
    {
        return $this->hasMany(Category::class, 'parent_id');
    }


    // protected $fillable = ['name', 'slug','image','status'];
    // public function products()
    // {
    //     return $this->hasMany(Product::class);
    // }
}
