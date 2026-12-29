<?php

namespace App\Models;

use Database\Factories\AdFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ad extends Model
{
    /** @use HasFactory<AdFactory> */
    use HasFactory;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'category_id',
        'place_id',
        'reference_number',
        'browser_id',
        'name',
        'email',
        'phone',
        'whatsup',
        'title',
        'slug',
        'price',
        'description',
        'type',
        'featured',
        'published',
        'status',
        'views',
        'reason',
        'start_date',
        'end_date',
        'ad_purpose_id',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'user_id' => 'integer',
            'category_id' => 'integer',
            'place_id' => 'integer',
            'price' => 'decimal:2',
            'featured' => 'boolean',
            'published' => 'boolean',
            'views' => 'integer',
            'start_date' => 'datetime',
            'end_date' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * @return BelongsTo<Place, $this>
     */
    public function place(): BelongsTo
    {
        return $this->belongsTo(Place::class);
    }

    /**
     * @return HasMany<AdImage, $this>
     */
    public function images(): HasMany
    {
        return $this->hasMany(AdImage::class);
    }
}
