<?php

use App\Http\Controllers\web\BannerController;
use Illuminate\Support\Facades\Route;

Route::controller(BannerController::class)->group(function () {
    Route::get('/admin/banners/page', 'adminBannersPage')->name('admin.banners.page');
    Route::post('/admin/banners', 'store')->name('admin.banners.store');
    Route::put('/admin/banners/{banner}', 'update')->name('admin.banners.update');
    Route::delete('/admin/banners/{banner}', 'destroy')->name('admin.banners.destroy');
});
