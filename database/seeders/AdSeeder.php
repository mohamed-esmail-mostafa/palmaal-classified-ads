<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AdSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         DB::transaction(function () {

            $faker = fake();

            $categoryIds = DB::table('categories')->pluck('id')->toArray();
            $placeIds = DB::table('places')->pluck('id')->toArray();
            $userIds = DB::table('users')->pluck('id')->toArray();

            $ads = [];
            $images = [];

            for ($i = 1; $i <= 1000; $i++) {

                $title = $faker->sentence(4);

                $adId = DB::table('ads')->insertGetId([
                    'user_id' => !empty($userIds) ? $faker->randomElement($userIds) : null,

                    'category_id' => !empty($categoryIds) ? $faker->randomElement($categoryIds) : null,

                    'place_id' => !empty($placeIds) ? $faker->randomElement($placeIds) : null,

                    'browser_id' => Str::uuid(),

                    'reference_number' => 'AD-' . str_pad($i, 6, '0', STR_PAD_LEFT),

                    'name' => $faker->name(),
                    'email' => $faker->safeEmail(),
                    'phone' => '01' . $faker->numerify('#########'),
                    'whatsup' => '01' . $faker->numerify('#########'),

                    'title' => $title,
                    'slug' => Str::slug($title) . '-' . Str::random(8),

                    'price' => $faker->boolean(80)
                        ? $faker->randomFloat(2, 100, 100000)
                        : null,

                    'description' => $faker->paragraphs(3, true),

                    'type' => $faker->randomElement(['free', 'paid']),
                    'featured' => $faker->boolean(20),
                    'published' => true,

                    'status' => 'approved',

                    'views' => $faker->numberBetween(0, 5000),

                    'reason' => null,

                    'start_date' => now()->subDays($faker->numberBetween(0, 30)),
                    'end_date' => now()->addDays($faker->numberBetween(7, 90)),

                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                // Generate 2-5 images per ad
                $imageCount = $faker->numberBetween(2, 5);

                for ($j = 1; $j <= $imageCount; $j++) {
                    $images[] = [
                        'ad_id' => $adId,
                        'image' => "https://picsum.photos/seed/ad-{$adId}-{$j}/800/600",
                        'image_id' => null,
                        'type' => 'image',
                        'size' => '800x600',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ];
                }
            }

            // Insert images in chunks
            foreach (array_chunk($images, 500) as $chunk) {
                DB::table('ad_images')->insert($chunk);
            }
        });
    
    }
}
