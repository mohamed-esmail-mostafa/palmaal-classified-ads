<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAdRequest;
use App\Services\AdService;
use Illuminate\Http\JsonResponse;

class AdController extends Controller
{
    public function __construct(protected AdService $adService) {}

    public function createAd(StoreAdRequest $request): JsonResponse
    {
        $rawImages = $request->file('images');
        $images = is_array($rawImages)
            ? array_values($rawImages)
            : ($rawImages !== null ? [$rawImages] : []);

        $ad = $this->adService->create(
            $request->validated(),
            $images,
            $request->user()
        );

        return response()->json([
            'message' => __('Ad created successfully.'),
            'data' => $ad,
        ], 201);
    }


    // getAds
    public function getAds(){
        return $this->adService->getAds();
    }
}
