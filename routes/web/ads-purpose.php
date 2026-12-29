<?php

use App\Http\Controllers\web\AdPurposeController;
use Illuminate\Support\Facades\Route;

Route::controller(AdPurposeController::class)->group(function () {
    Route::get("/ads/purpose/page", "adsPurposePage");
});