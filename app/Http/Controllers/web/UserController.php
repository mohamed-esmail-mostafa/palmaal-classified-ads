<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{
    public function ProfilePage(){
        $user = auth()->user();
        switch ($user->role) {
            case "user":
                return Inertia::render("profile/index");
                break;
            case "admin";
                 return Inertia::render("dashbaord");    
        }
    }
}
