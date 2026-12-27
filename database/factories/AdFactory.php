<?php

namespace Database\Factories;

use App\Models\Ad;
use App\Models\Category;
use App\Models\Place;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Ad>
 */
class AdFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = fake()->sentence(3);

        return [
            'category_id' => Category::factory(),
            'place_id' => Place::factory(),
            'reference_number' => 'AD-'.strtoupper(Str::random(10)),
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'whatsup' => fake()->phoneNumber(),
            'title' => $title,
            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(1, 9999),
            'price' => fake()->randomFloat(2, 10, 5000),
            'description' => fake()->paragraph(),
            'type' => 'free',
            'featured' => false,
            'published' => false,
            'status' => 'pending',
        ];
    }
}
