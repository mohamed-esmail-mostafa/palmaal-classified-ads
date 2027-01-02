<?php

use App\Http\Controllers\web\UserController;
use Illuminate\Support\Facades\Route;

Route::controller(UserController::class)->group(function () {
    Route::get("/profile" , "ProfilePage")->middleware("auth");
});