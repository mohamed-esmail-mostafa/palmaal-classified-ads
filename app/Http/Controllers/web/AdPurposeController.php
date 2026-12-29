<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Services\AdPurposeService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdPurposeController extends Controller
{
    // public function __constract(protected AdPurposeService $adPurposeService){}
     public function __construct(protected AdPurposeService $adPurposeService) {}

    public function adsPurposePage(){
        return Inertia::render("ads-purpose/index",[
            "AdPurpose"=> $this->adPurposeService->getAdPurpose(),
        ]);
    }
}
