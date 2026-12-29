<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::inertia('/', 'welcome')->name('home');
// Route::get("/" , function(){
//     return Inertia::render("home/index");
// });

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/web/public.php';
require __DIR__.'/settings.php';
require __DIR__.'/web/settings.php';
require __DIR__.'/web/places.php';
require __DIR__.'/web/categories.php';
require __DIR__.'/web/ads.php';
require __DIR__.'/web/banners.php';
require __DIR__.'/web/ads-purpose.php';
