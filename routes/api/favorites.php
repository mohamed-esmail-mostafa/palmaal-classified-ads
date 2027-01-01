<?php

use App\Http\Controllers\api\FavoriteController;
use Illuminate\Support\Facades\Route;

Route::controller(FavoriteController::class)->group(function () {
    Route::post('/favorites/{ad}', 'addAdToFav')->name('favorites.store');
    Route::delete('/favorites/{ad}', 'removeAdFromFav')->name('favorites.destroy');

    // Get all favorites for a user or device
    Route::get('/favorites', 'getFavorites')->name('favorites.index');
});
