<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAdRequest;
use App\Http\Requests\UpdateAdRequest;
use App\Models\Ad;
use App\Services\AdService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AdController extends Controller
{
    public function __construct(protected AdService $adService) {}

    public function createAdPage(): Response
    {
        return Inertia::render('ads/create');
    }

    public function store(StoreAdRequest $request): RedirectResponse
    {
        $rawImages = $request->file('images');
        $images = is_array($rawImages)
            ? array_values($rawImages)
            : ($rawImages !== null ? [$rawImages] : []);

        $this->adService->create(
            $request->validated(),
            $images,
            $request->user()
        );

        return back();
    }

    public function adminShowAds(): Response
    {
        return Inertia::render('ads/index');
    }

    public function update(UpdateAdRequest $request, Ad $ad): RedirectResponse
    {
        $this->adService->updateAd($ad, $request->validated());

        return back();
    }

    public function destroy(Ad $ad): RedirectResponse
    {
        $this->adService->deleteAd($ad);

        return back();
    }
}
