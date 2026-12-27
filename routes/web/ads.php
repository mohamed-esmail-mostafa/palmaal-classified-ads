<?php

use App\Http\Controllers\web\AdController;
use Illuminate\Support\Facades\Route;

Route::controller(AdController::class)->group(function () {
    Route::get('/create/ad/page', 'createAdPage')->name('create.ad.page');
    Route::post('/create/ad', 'store')->name('ads.store');
    // admin routes
    Route::get('/admin/show/ads', 'adminShowAds')->name('admin.show.ads');
});
