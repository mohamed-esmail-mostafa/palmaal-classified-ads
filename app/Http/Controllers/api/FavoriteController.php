<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Ad;
use App\Services\FavoriteService;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function __construct(protected FavoriteService $favoriteService) {}

    public function addAdToFav(Request $request, Ad $ad)
    {

        $favorite = $this->favoriteService->addFavorite($request, $ad);

        return response()->json([
            'message' => $favorite->wasRecentlyCreated
                ? 'Ad added to favorites successfully.'
                : 'Ad already exists in favorites.',
            'is_favorite' => true,
            'favorite' => $favorite,
        ]);

    }

    public function removeAdFromFav(Request $request, Ad $ad)
    {
        $favorite = $this->favoriteService->removeFavorite($request, $ad);

        return response()->json([
            'message' => 'Ad removed from favorites.',
            'is_favorite' => false,
        ]);
    }

    public function getFavorites(Request $request)
    {
        return response()->json(
            $this->favoriteService->getFavorites($request)
        );
    }
}
