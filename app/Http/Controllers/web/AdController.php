<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAdRequest;
use App\Http\Requests\UpdateAdRequest;
use App\Mail\NewAdSubmitted;
use App\Models\Ad;
use App\Services\AdService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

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

       $ad = $this->adService->create(
            $request->validated(),
            $images,
            $request->user()
        );

         try {
            Mail::to("mohamedesmail9225@gmail.com")
                ->send(new NewAdSubmitted($ad));

        } catch (Throwable $e) {
            dd($e->getMessage());
        }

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


    public function showAds(Request $request){
         $category = $request->query('category');
         $place = $request->query('place');
         return Inertia::render("ads/ads"); 
    }
}
