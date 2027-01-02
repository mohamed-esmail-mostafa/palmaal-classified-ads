<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicController extends Controller
{
   public function HomePage()
   {
      return Inertia::render("home/index");
   }

   public function SearchPage(Request $request){
      return Inertia::render("search/index", [
        'search' => $request->query('q', ''),
    ]);
   }
}
