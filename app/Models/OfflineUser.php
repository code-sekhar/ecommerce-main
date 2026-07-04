<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OfflineUser extends Model
{
    //
    protected $fillable = [
        'owner_name', 'address', 'city', 'state', 'zip', 'phone', 'status'
    ];
}
