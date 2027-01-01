<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    public function favoritesPage()
    {
        return Inertia::render('favorites/index');
    }
}
