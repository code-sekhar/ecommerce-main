<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
class Invoice extends Model
{
    protected $fillable = ['total', 'discount', 'vat','payment_mode', 'payable', 'user_id', 'customer_id', 'offline_user_id','payment_mode'];

    public function usser_addresses(): BelongsTo
    {
        return $this->belongsTo(UsserAddress::class, 'customer_id', 'id');
    }
    public function offline_users(): BelongsTo
    {
        return $this->belongsTo(OfflineUser::class, 'offline_user_id', 'id');
    }
}
