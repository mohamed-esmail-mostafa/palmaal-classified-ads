<?php

use App\Http\Controllers\api\AdController;
use Illuminate\Support\Facades\Route;

Route::controller(AdController::class)->group(function () {
    Route::post('/create/ad', 'createAd');
    Route::get('/get/ads', 'getAds');
});
