<?php

use App\Models\Banner;
use App\Services\CloudinaryService;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia as Assert;

test('admin banners page renders banners ordered by sort_order then newest', function () {
    $second = Banner::factory()->create([
        'title' => 'Second Banner',
        'sort_order' => 2,
    ]);
    $first = Banner::factory()->create([
        'title' => 'First Banner',
        'sort_order' => 1,
    ]);

    $this->get('/admin/banners/page')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('banners/index')
            ->has('banners', 2)
            ->where('banners.0.id', $first->id)
            ->where('banners.1.id', $second->id)
        );
});

test('it creates a banner with cloudinary image upload', function () {
    $file = UploadedFile::fake()->image('hero.png');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->once()
        ->withArgs(fn ($uploadedFile, $folder) => $uploadedFile instanceof UploadedFile && $folder === 'banners')
        ->andReturn([
            'url' => 'https://res.cloudinary.com/demo/image/upload/v1/banners/hero.webp',
            'public_id' => 'banners/hero',
        ]);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->post('/admin/banners', [
        'title' => 'Hero Promotion',
        'description' => 'Limited time offer',
        'button_text' => 'Post Now',
        'button_url' => '/create/ad/page',
        'sort_order' => 1,
        'is_active' => '1',
        'image' => $file,
    ])->assertRedirect();

    $this->assertDatabaseHas('banners', [
        'title' => 'Hero Promotion',
        'description' => 'Limited time offer',
        'button_text' => 'Post Now',
        'button_url' => '/create/ad/page',
        'sort_order' => 1,
        'is_active' => true,
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/banners/hero.webp',
        'image_id' => 'banners/hero',
    ]);
});

test('it updates a banner and replaces cloudinary image when a new file is uploaded', function () {
    $banner = Banner::factory()->create([
        'title' => 'Old Title',
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/banners/old.webp',
        'image_id' => 'banners/old',
        'is_active' => true,
    ]);

    $newFile = UploadedFile::fake()->image('updated.png');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->once()
        ->andReturn([
            'url' => 'https://res.cloudinary.com/demo/image/upload/v2/banners/new.webp',
            'public_id' => 'banners/new',
        ]);
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('banners/old')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->put("/admin/banners/{$banner->id}", [
        'title' => 'Updated Title',
        'description' => 'Updated description',
        'button_text' => 'Explore',
        'button_url' => '/',
        'sort_order' => 3,
        'is_active' => '0',
        'image' => $newFile,
    ])->assertRedirect();

    $this->assertDatabaseHas('banners', [
        'id' => $banner->id,
        'title' => 'Updated Title',
        'image' => 'https://res.cloudinary.com/demo/image/upload/v2/banners/new.webp',
        'image_id' => 'banners/new',
        'sort_order' => 3,
        'is_active' => false,
    ]);
});

test('it deletes a banner and removes its image from cloudinary', function () {
    $banner = Banner::factory()->create([
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/banners/delete_me.webp',
        'image_id' => 'banners/delete_me',
    ]);

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('banners/delete_me')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->delete("/admin/banners/{$banner->id}")
        ->assertRedirect();

    $this->assertDatabaseMissing('banners', ['id' => $banner->id]);
});

test('it validates required title and image on banner creation', function () {
    $this->post('/admin/banners', [
        'title' => '',
    ])->assertSessionHasErrors(['title', 'image']);
});
