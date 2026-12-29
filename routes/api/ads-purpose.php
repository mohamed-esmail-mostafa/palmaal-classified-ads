<?php


use App\Http\Controllers\api\AdPurposeController;
use Illuminate\Support\Facades\Route;

Route::controller(AdPurposeController::class)->group(function () {
    Route::get("/get/ads/purpose", "getAdsPurpose");
});