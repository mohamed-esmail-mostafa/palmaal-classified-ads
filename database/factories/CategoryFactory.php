<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $titleEn = fake()->unique()->words(2, true);

        return [
            'title_en' => ucwords($titleEn),
            'title_ar' => 'تصنيف '.fake()->numberBetween(1, 999),
            'slug' => Str::slug($titleEn) ?: 'category-'.fake()->unique()->numberBetween(1, 9999),
            'description' => fake()->sentence(8),
            'is_active' => true,
            'sort_order' => 0,
            'parent_id' => null,
            'meta_robots' => 'index, follow',
        ];
    }
}
