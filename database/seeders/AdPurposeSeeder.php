<?php

namespace Database\Seeders;

use App\Models\AdPurpose;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AdPurposeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         $purposes = [
            [
                'name_ar' => 'بيع',
                'name_en' => 'Sale',
                'slug' => 'بيع',
            ],
            [
                'name_ar' => 'شراء',
                'name_en' => 'Buy',
                'slug' => 'شراء',
            ],
            [
                'name_ar' => 'استبدال',
                'name_en' => 'Exchange',
                'slug' => 'استبدال',
            ],
        ];

        foreach ($purposes as $purpose) {
            AdPurpose::updateOrCreate(
                ['slug' => $purpose['slug']],
                $purpose
            );
        }
    }
}
