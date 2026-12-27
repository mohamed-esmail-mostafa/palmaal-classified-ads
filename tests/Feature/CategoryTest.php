<?php

use App\Models\Category;
use App\Services\CloudinaryService;
use Illuminate\Http\UploadedFile;
use Inertia\Testing\AssertableInertia as Assert;

test('categories page renders root categories with nested children', function () {
    $parent = Category::factory()->create([
        'title_en' => 'Food & Beverage',
        'slug' => 'food-beverage',
        'sort_order' => 1,
    ]);

    $child = Category::factory()->create([
        'title_en' => 'Cafes',
        'slug' => 'cafes',
        'parent_id' => $parent->id,
        'sort_order' => 1,
    ]);

    $this->get('/categories/page')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('categories/index')
            ->has('categories', 1)
            ->where('categories.0.id', $parent->id)
            ->has('categories.0.children', 1)
            ->where('categories.0.children.0.id', $child->id)
        );
});

test('it creates a category with cloudinary image and unique slug', function () {
    $file = UploadedFile::fake()->image('category.png');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->once()
        ->withArgs(fn ($uploadedFile, $folder) => $uploadedFile instanceof UploadedFile && $folder === 'categories')
        ->andReturn([
            'url' => 'https://res.cloudinary.com/demo/image/upload/v1/categories/cat.webp',
            'public_id' => 'categories/cat',
        ]);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->post('/admin/categories', [
        'title_en' => 'Restaurants',
        'title_ar' => 'مطاعم',
        'description' => 'Best dining spots',
        'is_active' => '1',
        'sort_order' => 2,
        'image' => $file,
        'meta_title' => 'Restaurants Meta',
    ])->assertRedirect();

    $this->assertDatabaseHas('categories', [
        'title_en' => 'Restaurants',
        'title_ar' => 'مطاعم',
        'slug' => 'restaurants',
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/categories/cat.webp',
        'image_id' => 'categories/cat',
        'is_active' => true,
        'sort_order' => 2,
        'meta_title' => 'Restaurants Meta',
    ]);

    $this->post('/admin/categories', [
        'title_en' => 'Restaurants',
        'title_ar' => 'مطاعم 2',
    ])->assertRedirect();

    $this->assertDatabaseHas('categories', [
        'slug' => 'restaurants-1',
    ]);
});

test('it updates a category and replaces its cloudinary image', function () {
    $category = Category::factory()->create([
        'title_en' => 'Old Category',
        'slug' => 'old-category',
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/categories/old.webp',
        'image_id' => 'categories/old',
    ]);

    $newFile = UploadedFile::fake()->image('new.png');

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('uploadToCloudinary')
        ->once()
        ->andReturn([
            'url' => 'https://res.cloudinary.com/demo/image/upload/v2/categories/new.webp',
            'public_id' => 'categories/new',
        ]);
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('categories/old')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->put("/admin/categories/{$category->id}", [
        'title_en' => 'Updated Category',
        'title_ar' => 'تصنيف محدث',
        'is_active' => '0',
        'sort_order' => 5,
        'image' => $newFile,
    ])->assertRedirect();

    $this->assertDatabaseHas('categories', [
        'id' => $category->id,
        'title_en' => 'Updated Category',
        'slug' => 'updated-category',
        'image' => 'https://res.cloudinary.com/demo/image/upload/v2/categories/new.webp',
        'image_id' => 'categories/new',
        'is_active' => false,
        'sort_order' => 5,
    ]);
});

test('it deletes a parent category and cleans up subtree cloudinary images', function () {
    $parent = Category::factory()->create([
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/categories/parent.webp',
        'image_id' => 'categories/parent',
    ]);

    $child = Category::factory()->create([
        'parent_id' => $parent->id,
        'image' => 'https://res.cloudinary.com/demo/image/upload/v1/categories/child.webp',
        'image_id' => 'categories/child',
    ]);

    $mock = Mockery::mock(CloudinaryService::class)->makePartial();
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('categories/parent')
        ->andReturn(true);
    $mock->shouldReceive('deleteFromCloudinary')
        ->once()
        ->with('categories/child')
        ->andReturn(true);
    $this->app->instance(CloudinaryService::class, $mock);

    $this->delete("/admin/categories/{$parent->id}")
        ->assertRedirect();

    $this->assertDatabaseMissing('categories', ['id' => $parent->id]);
    $this->assertDatabaseMissing('categories', ['id' => $child->id]);
});

test('it prevents circular parent assignment and requires at least one title', function () {
    $parent = Category::factory()->create();
    $child = Category::factory()->create(['parent_id' => $parent->id]);

    $this->post('/admin/categories', [
        'title_en' => '',
        'title_ar' => '',
    ])->assertSessionHasErrors(['title_en', 'title_ar']);

    $this->put("/admin/categories/{$parent->id}", [
        'title_en' => 'Parent',
        'parent_id' => $child->id,
    ])->assertSessionHasErrors('parent_id');
});
