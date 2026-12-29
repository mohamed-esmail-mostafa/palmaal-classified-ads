<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\AdPurposeService;
use Illuminate\Http\Request;

class AdPurposeController extends Controller
{
     public function __construct(protected AdPurposeService $adPurposeService) {}

    public function getAdsPurpose(){
        return response()->json([
            "data"=> $this->adPurposeService->getAdPurpose(),
        ]);
    }
}
