<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class HSNCode extends Model
{
    use HasFactory;
    protected $fillable = ['hsn_code', 'description', 'gst_rate'];
}
