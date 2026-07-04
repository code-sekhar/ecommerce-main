<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdvertisementBanner extends Model
{
    protected $fillable = [

        'title',

        'subtitle',

        'offer_text',

        'image',

        'youtube_url',

        'button_link',

        'sort_order',

        'status'

    ];
}
