<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */

    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0');
        DB::table('categories')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1');

      

     
         $categories = [
            [
                'en' => 'Vehicles',
                'ar' => 'سيارات ومركبات',
                'description_en' => 'Cars, motorcycles and all types of vehicles for sale.',
                'description_ar' => 'إعلانات بيع وشراء السيارات والدراجات والمركبات.',
                'children' => [
                    ['en' => 'Cars', 'ar' => 'سيارات'],
                    ['en' => 'Motorcycles', 'ar' => 'دراجات نارية'],
                    ['en' => 'Trucks & Heavy Vehicles', 'ar' => 'شاحنات ومركبات ثقيلة'],
                    ['en' => 'Car Accessories & Parts', 'ar' => 'قطع غيار وإكسسوارات سيارات'],
                    ['en' => 'Boats & Marine', 'ar' => 'قوارب ومعدات بحرية'],
                    ['en' => 'Bicycles', 'ar' => 'دراجات هوائية'],
                ],
            ],
            [
                'en' => 'Properties',
                'ar' => 'عقارات',
                'description_en' => 'Properties for sale and rent across the UAE.',
                'description_ar' => 'عقارات للبيع والإيجار في جميع أنحاء الإمارات.',
                'children' => [
                    ['en' => 'Apartments for Sale', 'ar' => 'شقق للبيع'],
                    ['en' => 'Apartments for Rent', 'ar' => 'شقق للإيجار'],
                    ['en' => 'Villas & Houses', 'ar' => 'فلل ومنازل'],
                    ['en' => 'Commercial Properties', 'ar' => 'عقارات تجارية'],
                    ['en' => 'Land & Plots', 'ar' => 'أراضي'],
                    ['en' => 'Rooms & Shared Accommodation', 'ar' => 'غرف وسكن مشترك'],
                ],
            ],
            [
                'en' => 'Electronics',
                'ar' => 'إلكترونيات',
                'description_en' => 'Phones, computers, televisions and electronic devices.',
                'description_ar' => 'هواتف وأجهزة كمبيوتر وتلفزيونات وإلكترونيات.',
                'children' => [
                    ['en' => 'Mobile Phones', 'ar' => 'هواتف محمولة'],
                    ['en' => 'Computers & Laptops', 'ar' => 'كمبيوتر ولابتوب'],
                    ['en' => 'Tablets', 'ar' => 'أجهزة لوحية'],
                    ['en' => 'TVs & Audio', 'ar' => 'تلفزيونات وصوتيات'],
                    ['en' => 'Gaming', 'ar' => 'ألعاب إلكترونية'],
                    ['en' => 'Cameras', 'ar' => 'كاميرات'],
                    ['en' => 'Home Appliances', 'ar' => 'أجهزة منزلية'],
                ],
            ],
            [
                'en' => 'Home & Furniture',
                'ar' => 'المنزل والأثاث',
                'description_en' => 'Furniture, home accessories and household items.',
                'description_ar' => 'أثاث منزلي وديكورات ومستلزمات المنزل.',
                'children' => [
                    ['en' => 'Living Room Furniture', 'ar' => 'أثاث غرف المعيشة'],
                    ['en' => 'Bedroom Furniture', 'ar' => 'أثاث غرف النوم'],
                    ['en' => 'Kitchen & Dining', 'ar' => 'المطبخ والسفرة'],
                    ['en' => 'Home Decor', 'ar' => 'ديكورات منزلية'],
                    ['en' => 'Garden & Outdoor', 'ar' => 'الحدائق والمساحات الخارجية'],
                    ['en' => 'Household Items', 'ar' => 'أدوات منزلية'],
                ],
            ],
            [
                'en' => 'Fashion & Beauty',
                'ar' => 'الأزياء والجمال',
                'description_en' => 'Clothing, shoes, accessories and beauty products.',
                'description_ar' => 'ملابس وأحذية وإكسسوارات ومنتجات الجمال.',
                'children' => [
                    ['en' => 'Men Clothing', 'ar' => 'ملابس رجالية'],
                    ['en' => 'Women Clothing', 'ar' => 'ملابس نسائية'],
                    ['en' => 'Kids Clothing', 'ar' => 'ملابس أطفال'],
                    ['en' => 'Shoes', 'ar' => 'أحذية'],
                    ['en' => 'Watches & Jewelry', 'ar' => 'ساعات ومجوهرات'],
                    ['en' => 'Bags & Accessories', 'ar' => 'حقائب وإكسسوارات'],
                    ['en' => 'Beauty & Personal Care', 'ar' => 'الجمال والعناية الشخصية'],
                ],
            ],
            [
                'en' => 'Jobs',
                'ar' => 'وظائف',
                'description_en' => 'Job opportunities and employment vacancies.',
                'description_ar' => 'فرص عمل ووظائف شاغرة في مختلف المجالات.',
                'children' => [
                    ['en' => 'Administration', 'ar' => 'إدارة'],
                    ['en' => 'Accounting & Finance', 'ar' => 'محاسبة ومالية'],
                    ['en' => 'IT & Technology', 'ar' => 'تكنولوجيا المعلومات'],
                    ['en' => 'Sales & Marketing', 'ar' => 'مبيعات وتسويق'],
                    ['en' => 'Engineering', 'ar' => 'هندسة'],
                    ['en' => 'Hospitality & Tourism', 'ar' => 'ضيافة وسياحة'],
                    ['en' => 'Drivers & Delivery', 'ar' => 'سائقون وتوصيل'],
                    ['en' => 'Other Jobs', 'ar' => 'وظائف أخرى'],
                ],
            ],
            [
                'en' => 'Services',
                'ar' => 'خدمات',
                'description_en' => 'Professional, personal and business services.',
                'description_ar' => 'خدمات مهنية وشخصية وخدمات للشركات.',
                'children' => [
                    ['en' => 'Home Maintenance', 'ar' => 'صيانة المنازل'],
                    ['en' => 'Cleaning Services', 'ar' => 'خدمات التنظيف'],
                    ['en' => 'Moving & Relocation', 'ar' => 'نقل الأثاث والانتقال'],
                    ['en' => 'Education & Training', 'ar' => 'تعليم وتدريب'],
                    ['en' => 'IT & Web Services', 'ar' => 'خدمات تقنية وتصميم مواقع'],
                    ['en' => 'Car Services', 'ar' => 'خدمات السيارات'],
                    ['en' => 'Business Services', 'ar' => 'خدمات الأعمال'],
                    ['en' => 'Other Services', 'ar' => 'خدمات أخرى'],
                ],
            ],
            [
                'en' => 'Pets & Animals',
                'ar' => 'حيوانات أليفة',
                'description_en' => 'Pets, animal supplies and accessories.',
                'description_ar' => 'حيوانات أليفة ومستلزماتها وإكسسواراتها.',
                'children' => [
                    ['en' => 'Cats', 'ar' => 'قطط'],
                    ['en' => 'Dogs', 'ar' => 'كلاب'],
                    ['en' => 'Birds', 'ar' => 'طيور'],
                    ['en' => 'Fish & Aquariums', 'ar' => 'أسماك وأحواض'],
                    ['en' => 'Pet Accessories', 'ar' => 'مستلزمات الحيوانات'],
                    ['en' => 'Other Animals', 'ar' => 'حيوانات أخرى'],
                ],
            ],
            [
                'en' => 'Sports & Hobbies',
                'ar' => 'رياضة وهوايات',
                'description_en' => 'Sports equipment, outdoor activities and hobbies.',
                'description_ar' => 'معدات رياضية وأدوات الهوايات والأنشطة الخارجية.',
                'children' => [
                    ['en' => 'Fitness Equipment', 'ar' => 'معدات اللياقة البدنية'],
                    ['en' => 'Sports Equipment', 'ar' => 'معدات رياضية'],
                    ['en' => 'Camping & Outdoor', 'ar' => 'التخييم والرحلات'],
                    ['en' => 'Musical Instruments', 'ar' => 'آلات موسيقية'],
                    ['en' => 'Books & Magazines', 'ar' => 'كتب ومجلات'],
                    ['en' => 'Collectibles & Antiques', 'ar' => 'مقتنيات وتحف'],
                ],
            ],
            [
                'en' => 'Business & Industrial',
                'ar' => 'تجارة وصناعة',
                'description_en' => 'Commercial equipment, machinery and business supplies.',
                'description_ar' => 'معدات تجارية وصناعية وآلات ومستلزمات الأعمال.',
                'children' => [
                    ['en' => 'Office Equipment', 'ar' => 'معدات مكتبية'],
                    ['en' => 'Industrial Equipment', 'ar' => 'معدات صناعية'],
                    ['en' => 'Construction Equipment', 'ar' => 'معدات بناء'],
                    ['en' => 'Restaurant Equipment', 'ar' => 'معدات مطاعم'],
                    ['en' => 'Wholesale & Trading', 'ar' => 'جملة وتجارة'],
                    ['en' => 'Shops & Businesses for Sale', 'ar' => 'محلات ومشاريع للبيع'],
                ],
            ],
        ];

        $now = now();

        foreach ($categories as $index => $category) {
            $parentId = DB::table('categories')->insertGetId([
                'title_en' => $category['en'],
                'title_ar' => $category['ar'],
                'slug' => $this->makeSlug($category['ar']),
                'description' => $category['description_ar'],
                'image' => null,
                'image_id' => null,
                'is_active' => true,
                'sort_order' => $index + 1,
                'parent_id' => null,
                'meta_title' => $category['ar'],
                'meta_description' => $category['description_ar'],
                'meta_keywords' => $category['ar'],
                'meta_robots' => 'index, follow',
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            foreach ($category['children'] as $childIndex => $child) {
                DB::table('categories')->insert([
                    'title_en' => $child['en'],
                    'title_ar' => $child['ar'],
                    'slug' => $this->makeSlug($child['ar']),
                    'description' => $child['ar'],
                    'image' => null,
                    'image_id' => null,
                    'is_active' => true,
                    'sort_order' => $childIndex + 1,
                    'parent_id' => $parentId,
                    'meta_title' => $child['ar'],
                    'meta_description' => $child['ar'],
                    'meta_keywords' => $child['ar'],
                    'meta_robots' => 'index, follow',
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }
    }

    private function makeSlug(string $title): string
    {
        return Str::of($title)
            ->trim()
            ->replaceMatches('/\s+/u', '-')
            ->toString();
    

    }


}
