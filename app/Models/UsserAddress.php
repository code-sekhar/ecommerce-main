<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UsserAddress extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'owner_name',
        'address',
        'city',
        'state',
        'zip',
        'phone',
        'status'
    ];
}
