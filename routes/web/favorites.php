<?php

use App\Http\Controllers\web\FavoriteController;
use Illuminate\Support\Facades\Route;

Route::controller(FavoriteController::class)->group(function () {

    Route::get('/favorites/page', 'favoritesPage')->name('favorites.page');

});
