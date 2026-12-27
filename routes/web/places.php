<?php

use App\Http\Controllers\web\PlaceController;
use Illuminate\Support\Facades\Route;

Route::controller(PlaceController::class)->group(function () {
    Route::get('/places/page', 'PlacesPage')->name('places.page');
    Route::post('/admin/places', 'store')->name('admin.places.store');
    Route::put('/admin/places/{slug}', 'update')->name('admin.places.update');
    Route::delete('/admin/places/{place}', 'destroy')->name('admin.places.destroy');
});
