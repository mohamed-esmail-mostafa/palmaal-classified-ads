<?php

namespace Database\Factories;

use App\Models\Place;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Place>
 */
class PlaceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $nameEn = fake()->unique()->company();

        return [
            'name_en' => $nameEn,
            'name_ar' => 'مكان '.fake()->numberBetween(1, 999),
            'slug' => Str::slug($nameEn) ?: 'place-'.fake()->unique()->numberBetween(1, 9999),
            'description' => fake()->sentence(8),
            'address' => fake()->address(),
            'latitude' => (string) fake()->latitude(),
            'longitude' => (string) fake()->longitude(),
        ];
    }
}
