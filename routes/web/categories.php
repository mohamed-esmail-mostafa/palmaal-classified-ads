<?php

use App\Http\Controllers\web\CategoryController;
use Illuminate\Support\Facades\Route;

Route::controller(CategoryController::class)->group(function () {
    Route::get('/categories/page', 'CategoriesPage')->name('categories.page');
    Route::post('/admin/categories', 'store')->name('admin.categories.store');
    Route::put('/admin/categories/{category}', 'update')->name('admin.categories.update');
    Route::delete('/admin/categories/{category}', 'destroy')->name('admin.categories.destroy');


    // show children of main category
    Route::get('/show/sub/categories/{slug}','showSubCategories')->name('show.sub.categories');
});
