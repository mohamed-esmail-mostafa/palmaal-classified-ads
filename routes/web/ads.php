<?php

use App\Http\Controllers\web\AdController;
use Illuminate\Support\Facades\Route;

Route::controller(AdController::class)->group(function () {
    Route::get('/create/ad/page', 'createAdPage')->name('create.ad.page');
    Route::post('/create/ad', 'store')->name('ads.store');
    // Route::get('/show/ads/by/category/{slug?}', 'showAdsByCategory')->name('ads.by-category');
     Route::get('/show/ads', 'showAds')->name('ads.index');
    // Admin routes
    Route::get('/admin/show/ads', 'adminShowAds')->name('admin.show.ads');
    Route::put('/admin/ads/{ad}', 'update')->name('admin.ads.update');
    Route::delete('/admin/ads/{ad}', 'destroy')->name('admin.ads.destroy');
});
