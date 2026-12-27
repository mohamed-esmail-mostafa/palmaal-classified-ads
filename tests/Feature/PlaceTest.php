<?php

use App\Models\Place;
use Inertia\Testing\AssertableInertia as Assert;

test('places page renders places list ordered by newest first', function () {
    $older = Place::factory()->create([
        'name_en' => 'Older Place',
        'slug' => 'older-place',
    ]);
    $newer = Place::factory()->create([
        'name_en' => 'Newer Place',
        'slug' => 'newer-place',
    ]);

    $this->get('/places/page')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('places/index')
            ->has('places', 2)
            ->where('places.0.id', $newer->id)
            ->where('places.1.id', $older->id)
        );
});

test('it creates a place with a unique slug and optional location fields', function () {
    $this->post('/admin/places', [
        'name_en' => 'Downtown Hub',
        'name_ar' => 'مركز المدينة',
        'description' => 'Main flagship location',
        'address' => 'King Fahd Road, Riyadh',
        'latitude' => '24.7136',
        'longitude' => '46.6753',
    ])->assertRedirect();

    $this->assertDatabaseHas('places', [
        'name_en' => 'Downtown Hub',
        'name_ar' => 'مركز المدينة',
        'slug' => 'downtown-hub',
        'description' => 'Main flagship location',
        'address' => 'King Fahd Road, Riyadh',
        'latitude' => '24.7136',
        'longitude' => '46.6753',
    ]);

    $this->post('/admin/places', [
        'name_en' => 'Downtown Hub',
        'name_ar' => 'مركز المدينة 2',
    ])->assertRedirect();

    $this->assertDatabaseHas('places', [
        'slug' => 'downtown-hub-1',
    ]);
});

test('it transliterates arabic names and falls back to default slug for empty slugs', function () {
    $this->post('/admin/places', [
        'name_en' => null,
        'name_ar' => 'حديقة الملك سلمان',
    ])->assertRedirect();

    $this->assertDatabaseHas('places', [
        'name_ar' => 'حديقة الملك سلمان',
        'slug' => 'hdyk-almlk-slman',
    ]);

    $this->post('/admin/places', [
        'name_en' => '!!!',
        'name_ar' => null,
    ])->assertRedirect();

    $this->assertDatabaseHas('places', [
        'name_en' => '!!!',
        'slug' => 'place',
    ]);
});

test('it updates a place by slug and clears optional fields when null', function () {
    $place = Place::factory()->create([
        'name_en' => 'Old Branch',
        'name_ar' => 'الفرع القديم',
        'slug' => 'old-branch',
        'description' => 'Old description',
        'address' => 'Old address',
        'latitude' => '24.7000',
        'longitude' => '46.6000',
    ]);

    $this->put("/admin/places/{$place->slug}", [
        'name_en' => 'New Branch',
        'name_ar' => 'الفرع الجديد',
        'description' => null,
        'address' => 'New Street 12',
        'latitude' => '25.2048',
        'longitude' => '55.2708',
    ])->assertRedirect();

    $this->assertDatabaseHas('places', [
        'id' => $place->id,
        'name_en' => 'New Branch',
        'name_ar' => 'الفرع الجديد',
        'slug' => 'new-branch',
        'description' => null,
        'address' => 'New Street 12',
        'latitude' => '25.2048',
        'longitude' => '55.2708',
    ]);
});

test('it deletes a place', function () {
    $place = Place::factory()->create();

    $this->delete("/admin/places/{$place->id}")
        ->assertRedirect();

    $this->assertDatabaseMissing('places', [
        'id' => $place->id,
    ]);
});

test('it validates required names and coordinate bounds', function () {
    $this->post('/admin/places', [
        'name_en' => '',
        'name_ar' => '',
    ])->assertSessionHasErrors(['name_en', 'name_ar']);

    $this->post('/admin/places', [
        'name_en' => 'Valid Place',
        'latitude' => '120',
        'longitude' => '-200',
    ])->assertSessionHasErrors(['latitude', 'longitude']);
});
