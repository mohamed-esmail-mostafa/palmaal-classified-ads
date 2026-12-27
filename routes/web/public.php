<?php

use App\Http\Controllers\web\PublicController;
use Illuminate\Support\Facades\Route;

Route::controller(PublicController::class)->group(function () {
    Route::get("/" , "HomePage")->name("home");
});