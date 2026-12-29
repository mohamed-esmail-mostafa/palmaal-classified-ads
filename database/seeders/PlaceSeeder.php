<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PlaceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        DB::table('places')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $places = [
            // Abu Dhabi
            ['name_en' => 'Abu Dhabi', 'name_ar' => 'أبوظبي'],
            ['name_en' => 'Al Ain', 'name_ar' => 'العين'],
            ['name_en' => 'Al Dhafra', 'name_ar' => 'الظفرة'],
            ['name_en' => 'Madinat Zayed', 'name_ar' => 'مدينة زايد'],
            ['name_en' => 'Ruwais', 'name_ar' => 'الرويس'],
            ['name_en' => 'Liwa', 'name_ar' => 'ليوا'],

            // Dubai
            ['name_en' => 'Dubai', 'name_ar' => 'دبي'],
            ['name_en' => 'Deira', 'name_ar' => 'ديرة'],
            ['name_en' => 'Bur Dubai', 'name_ar' => 'بر دبي'],
            ['name_en' => 'Jumeirah', 'name_ar' => 'جميرا'],
            ['name_en' => 'Al Barsha', 'name_ar' => 'البرشاء'],
            ['name_en' => 'Dubai Marina', 'name_ar' => 'مرسى دبي'],
            ['name_en' => 'Business Bay', 'name_ar' => 'الخليج التجاري'],
            ['name_en' => 'Downtown Dubai', 'name_ar' => 'وسط مدينة دبي'],
            ['name_en' => 'Jebel Ali', 'name_ar' => 'جبل علي'],
            ['name_en' => 'International City', 'name_ar' => 'المدينة العالمية'],

            // Sharjah
            ['name_en' => 'Sharjah', 'name_ar' => 'الشارقة'],
            ['name_en' => 'Khor Fakkan', 'name_ar' => 'خورفكان'],
            ['name_en' => 'Kalba', 'name_ar' => 'كلباء'],
            ['name_en' => 'Dibba Al-Hisn', 'name_ar' => 'دبا الحصن'],
            ['name_en' => 'Al Dhaid', 'name_ar' => 'الذيد'],
            ['name_en' => 'Mleiha', 'name_ar' => 'مليحة'],

            // Ajman
            ['name_en' => 'Ajman', 'name_ar' => 'عجمان'],
            ['name_en' => 'Al Manama', 'name_ar' => 'المنامة'],
            ['name_en' => 'Masfout', 'name_ar' => 'مصفوت'],

            // Umm Al Quwain
            ['name_en' => 'Umm Al Quwain', 'name_ar' => 'أم القيوين'],
            ['name_en' => 'Falaj Al Mualla', 'name_ar' => 'فلج المعلا'],

            // Ras Al Khaimah
            ['name_en' => 'Ras Al Khaimah', 'name_ar' => 'رأس الخيمة'],
            ['name_en' => 'Al Jazirah Al Hamra', 'name_ar' => 'الجزيرة الحمراء'],
            ['name_en' => 'Digdaga', 'name_ar' => 'دقداقة'],
            ['name_en' => 'Khatt', 'name_ar' => 'خت'],

            // Fujairah
            ['name_en' => 'Fujairah', 'name_ar' => 'الفجيرة'],
            ['name_en' => 'Dibba Al Fujairah', 'name_ar' => 'دبا الفجيرة'],
            ['name_en' => 'Al Badiyah', 'name_ar' => 'البدية'],
            ['name_en' => 'Masafi', 'name_ar' => 'مسافي'],
            ['name_en' => 'Qidfa', 'name_ar' => 'قدفع'],
        ];

        $now = now();

        $data = collect($places)->map(function ($place) use ($now) {
            return [
                'name_en' => $place['name_en'],
                'name_ar' => $place['name_ar'],

                // Arabic slug
                'slug' => Str::of($place['name_ar'])
                    ->trim()
                    ->replaceMatches('/\s+/u', '-')
                    ->toString(),

                'description' => null,
                'address' => null,
                'latitude' => null,
                'longitude' => null,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        })->toArray();

        DB::table('places')->insert($data);
    }
}
