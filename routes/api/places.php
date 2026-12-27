<?php

use App\Http\Controllers\api\PlaceController;
use Illuminate\Support\Facades\Route;

Route::controller(PlaceController::class)->group(function () {
    Route::get('/places', 'getPlaces');
});
