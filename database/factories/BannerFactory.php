<?php

namespace Database\Factories;

use App\Models\Banner;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Banner>
 */
class BannerFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'description' => fake()->sentence(10),
            'image' => 'https://res.cloudinary.com/demo/image/upload/v1/banners/'.Str::random(8).'.webp',
            'image_id' => 'banners/'.Str::random(8),
            'button_text' => 'Learn More',
            'button_url' => '/create/ad/page',
            'sort_order' => 0,
            'is_active' => true,
        ];
    }
}
