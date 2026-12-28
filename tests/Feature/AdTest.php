<?php

use App\Models\Ad;
use App\Models\Category;
use App\Models\Place;
use App\Models\User;
use App\Services\CloudinaryService;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia as Assert;

test('create ad page renders successfully for guests and authenticated users', function () {
    $this->get('/create/ad/page')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('ads/create')
        );
});

test('guest user can create multiple ads with browser id and unique reference numbers and images', function () {
    $parentCategory = Category::factory()->create(['title_en' => 'Real Estate']);
    $childCategory = Category::factory()->create([
        'title_en' => 'Apartments',
        'parent_id' => $parentCategory->id,
    ]);
    $place = Place::factory()->create(['name_en' => 'Riyadh']);

    $imageOne = UploadedFile::fake()->image('photo1.jpg');
    $imageTwo = UploadedFile::fake()->image('photo2.jpg');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->twice()
        ->withArgs(fn ($uploadedFile, $folder) => $uploadedFile instanceof UploadedFile && $folder === 'ads')
        ->andReturn(
            [
                'url' => 'https://res.cloudinary.com/demo/image/upload/v1/ads/photo1.webp',
                'public_id' => 'ads/photo1',
            ],
            [
                'url' => 'https://res.cloudinary.com/demo/image/upload/v1/ads/photo2.webp',
                'public_id' => 'ads/photo2',
            ],
        );
    $this->app->instance(CloudinaryService::class, $mock);

    $this->post('/create/ad', [
        'category_id' => $childCategory->id,
        'place_id' => $place->id,
        'title' => 'Luxury Apartment',
        'price' => '250000',
        'type' => 'free',
        'description' => 'Spacious 2-bedroom apartment',
        'name' => 'Guest Seller',
        'email' => 'guest@example.com',
        'phone' => '+966500000001',
        'whatsup' => '+966500000001',
        'browser_id' => 'BRW-TEST123456',
        'reference_number' => 'BRW123-1001',
        'images' => [$imageOne, $imageTwo],
    ])->assertRedirect();

    $ad = Ad::query()->where('title', 'Luxury Apartment')->firstOrFail();

    expect($ad->user_id)->toBeNull();
    expect($ad->category_id)->toBe($childCategory->id);
    expect($ad->place_id)->toBe($place->id);
    expect($ad->browser_id)->toBe('BRW-TEST123456');
    expect($ad->reference_number)->toBe('BRW123-1001');
    expect($ad->images)->toHaveCount(2);

    // Creating a second ad from the same browser must succeed with a distinct reference_number
    $this->post('/create/ad', [
        'category_id' => $childCategory->id,
        'title' => 'Second Guest Ad',
        'browser_id' => 'BRW-TEST123456',
        'reference_number' => 'BRW123-1001',
    ])->assertRedirect();

    $secondAd = Ad::query()->where('title', 'Second Guest Ad')->firstOrFail();

    expect($secondAd->browser_id)->toBe('BRW-TEST123456');
    expect($secondAd->reference_number)->not->toBe('BRW123-1001');
});

test('authenticated user creates an ad linked to their user id', function () {
    $user = User::factory()->create([
        'name' => 'Ahmed Ali',
        'email' => 'ahmed@example.com',
    ]);
    $category = Category::factory()->create();

    $this->actingAs($user)
        ->post('/create/ad', [
            'category_id' => $category->id,
            'title' => 'Mountain Bike',
            'price' => '1200',
            'type' => 'paid',
        ])
        ->assertRedirect();

    $ad = Ad::query()->where('title', 'Mountain Bike')->firstOrFail();

    expect($ad->user_id)->toBe($user->id);
    expect($ad->browser_id)->toBeNull();
    expect($ad->name)->toBe('Ahmed Ali');
    expect($ad->email)->toBe('ahmed@example.com');
    expect($ad->type)->toBe('paid');
});

test('api create ad endpoint creates an ad and returns json', function () {
    $category = Category::factory()->create();
    $place = Place::factory()->create();

    $response = $this->postJson('/api/create/ad', [
        'category_id' => $category->id,
        'place_id' => $place->id,
        'title' => 'API Ad Listing',
        'browser_id' => 'BRW-API-999',
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.title', 'API Ad Listing')
        ->assertJsonPath('data.browser_id', 'BRW-API-999')
        ->assertJsonPath('data.place_id', $place->id);
});

test('create ad validates required title and valid category', function () {
    $this->post('/create/ad', [
        'title' => '',
        'category_id' => 99999,
        'price' => '-5',
    ])->assertSessionHasErrors(['title', 'category_id', 'price']);
});

test('admin ads page renders and api filters ads by search status and type', function () {
    $this->get('/admin/show/ads')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('ads/index')
        );

    Ad::factory()->create([
        'title' => 'Approved Villa',
        'status' => 'approved',
        'type' => 'paid',
    ]);
    Ad::factory()->create([
        'title' => 'Pending Bike',
        'status' => 'pending',
        'type' => 'free',
    ]);

    $this->getJson('/api/get/ads?search=Villa&status=approved&type=paid')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.title', 'Approved Villa');
});

test('admin can moderate update and delete an ad with cloudinary cleanup', function () {
    $ad = Ad::factory()->create([
        'status' => 'pending',
        'published' => false,
        'featured' => false,
    ]);

    $ad->images()->create([
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/ads/sample.webp',
        'image_id' => 'ads/sample',
        'type' => 'image',
        'size' => '1024',
    ]);

    $this->put("/admin/ads/{$ad->id}", [
        'status' => 'approved',
        'featured' => true,
    ])->assertRedirect();

    $this->assertDatabaseHas('ads', [
        'id' => $ad->id,
        'status' => 'approved',
        'published' => true,
        'featured' => true,
    ]);

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('ads/sample')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->delete("/admin/ads/{$ad->id}")
        ->assertRedirect();

    $this->assertDatabaseMissing('ads', ['id' => $ad->id]);
});
