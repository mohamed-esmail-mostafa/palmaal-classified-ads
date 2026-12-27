<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Services\PlaceService;

class PlaceController extends Controller
{
    public function __construct(protected PlaceService $placeService) {}

    public function getPlaces()
    {
        $places = $this->placeService->getPlaces();

        return response()->json([
            'data' => $places,
        ]);

    }
}
