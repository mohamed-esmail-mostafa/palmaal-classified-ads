<?php

use App\Models\Ad;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('favorites page renders successfully', function () {
    $this->get('/favorites/page')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('favorites/index')
        );
});

test('guest can add, list, and remove favorites using X-Device-Id header', function () {
    $ad = Ad::factory()->create(['title' => 'Guest Saved Ad']);
    $deviceId = '11111111-2222-3333-4444-555555555555';

    $this->withHeaders(['X-Device-Id' => $deviceId])
        ->postJson("/api/favorites/{$ad->id}")
        ->assertOk()
        ->assertJsonPath('is_favorite', true);

    $this->withHeaders(['X-Device-Id' => $deviceId])
        ->getJson('/api/favorites')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.ad_id', $ad->id)
        ->assertJsonPath('data.0.ad.title', 'Guest Saved Ad');

    $this->withHeaders(['X-Device-Id' => $deviceId])
        ->deleteJson("/api/favorites/{$ad->id}")
        ->assertOk()
        ->assertJsonPath('is_favorite', false);

    $this->withHeaders(['X-Device-Id' => $deviceId])
        ->getJson('/api/favorites')
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('authenticated user can list and remove their favorites', function () {
    $user = User::factory()->create();
    $ad = Ad::factory()->create(['title' => 'User Saved Ad']);

    $this->actingAs($user)
        ->postJson("/api/favorites/{$ad->id}")
        ->assertOk()
        ->assertJsonPath('is_favorite', true);

    $this->actingAs($user)
        ->getJson('/api/favorites')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.ad.title', 'User Saved Ad');

    $this->actingAs($user)
        ->deleteJson("/api/favorites/{$ad->id}")
        ->assertOk()
        ->assertJsonPath('is_favorite', false);

    $this->actingAs($user)
        ->getJson('/api/favorites')
        ->assertOk()
        ->assertJsonCount(0, 'data');
});
