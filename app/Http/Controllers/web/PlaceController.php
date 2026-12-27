<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePlaceRequest;
use App\Http\Requests\UpdatePlaceRequest;
use App\Models\Place;
use App\Services\PlaceService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PlaceController extends Controller
{
    public function __construct(protected PlaceService $placeService) {}

    public function PlacesPage(): Response
    {
        return Inertia::render('places/index', [
            'places' => $this->placeService->getPlaces(),
        ]);
    }

    public function store(StorePlaceRequest $request): RedirectResponse
    {
        $this->placeService->storePlace($request->validated());
        return back();
    }

    public function update(UpdatePlaceRequest $request, string $slug): RedirectResponse
    {
        $this->placeService->updatePlace($request->validated(), $slug);
        return back();
    }

    public function destroy(Place $place): RedirectResponse
    {
        $this->placeService->deletePlace($place);

        return back();
    }
}
