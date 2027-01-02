<?php

namespace App\Models;

use App\Models\Ad;
use App\Models\Favorite;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FavoriteItem extends Model
{
    /** @use HasFactory<\Database\Factories\FavoriteItemFactory> */
    use HasFactory;

    protected $fillable = [
        'favorite_id',
        'ad_id',
    ];

    public function favorite()
    {
        return $this->belongsTo(Favorite::class);
    }

    public function ad()
    {
        return $this->belongsTo(Ad::class);
    }
}
