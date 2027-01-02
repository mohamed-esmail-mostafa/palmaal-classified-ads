<?php

use App\Models\Ad;
use Inertia\Testing\AssertableInertia as Assert;

test('search page renders with query prop', function () {
    $this->get('/search?q=villa')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('search/index')
            ->where('search', 'villa')
        );
});

test('ads api filters by search query and type', function () {
    Ad::factory()->create([
        'title' => 'Modern Villa in Riyadh',
        'type' => 'paid',
    ]);
    Ad::factory()->create([
        'title' => 'Used Sedan Car',
        'type' => 'free',
    ]);

    $this->getJson('/api/get/ads?search=Villa&per_page=12')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.title', 'Modern Villa in Riyadh');

    $this->getJson('/api/get/ads?type=free&per_page=12')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.title', 'Used Sedan Car');
});
