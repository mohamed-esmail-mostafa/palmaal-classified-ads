<?php

namespace App\Services;

use App\Models\Ad;
use App\Models\Favorite;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FavoriteService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function addFavorite(Request $request, Ad $ad): JsonResponse|Favorite
    {
        $user = $request->user();
        $deviceId = $request->header('X-Device-Id');

        // Guests must provide a device ID.
        if (! $user && ! $deviceId) {
            return response()->json([
                'message' => 'Device ID is required.',
            ], 422);
        }

        if ($deviceId && ! preg_match('/^[a-f0-9-]{36}$/i', $deviceId)) {
            return response()->json([
                'message' => 'Invalid device ID.',
            ], 422);
        }

        $favorite = Favorite::firstOrCreate(
            [
                'user_id' => $user?->id,
                'device_id' => $user ? null : $deviceId,
                'ad_id' => $ad->id,
            ]
        );

        return $favorite;
    }

    public function removeFavorite(Request $request, Ad $ad): void
    {
        $user = $request->user();
        $deviceId = $request->header('X-Device-Id');

        Favorite::where('ad_id', $ad->id)
            ->where(function ($query) use ($user, $deviceId) {
                if ($user) {
                    $query->where('user_id', $user->id);

                    if ($deviceId) {
                        $query->orWhere(function ($q) use ($deviceId) {
                            $q->where('device_id', $deviceId)
                                ->whereNull('user_id');
                        });
                    }
                } else {
                    $query->whereNull('user_id')
                        ->where('device_id', $deviceId);
                }
            })
            ->delete();
    }

    /**
     * @return LengthAwarePaginator<int, Favorite>
     */
    public function getFavorites(Request $request): LengthAwarePaginator
    {
        $user = $request->user();
        $deviceId = $request->header('X-Device-Id');

        return Favorite::with('ad.images')
            ->where(function ($query) use ($user, $deviceId) {
                if ($user) {
                    $query->where('user_id', $user->id);

                    if ($deviceId) {
                        $query->orWhere(function ($q) use ($deviceId) {
                            $q->whereNull('user_id')
                                ->where('device_id', $deviceId);
                        });
                    }
                } else {
                    $query->whereNull('user_id')
                        ->where('device_id', $deviceId);
                }
            })
            ->latest()
            ->paginate(20);
    }

    public function isFavorite(Request $request, Ad $ad): bool
    {
        $user = $request->user();
        $deviceId = $request->header('X-Device-Id');

        return Favorite::where('ad_id', $ad->id)
            ->where(function ($query) use ($user, $deviceId) {
                if ($user) {
                    $query->where('user_id', $user->id);

                    if ($deviceId) {
                        $query->orWhere(function ($q) use ($deviceId) {
                            $q->whereNull('user_id')
                                ->where('device_id', $deviceId);
                        });
                    }
                } else {
                    $query->whereNull('user_id')
                        ->where('device_id', $deviceId);
                }
            })
            ->exists();
    }
}
