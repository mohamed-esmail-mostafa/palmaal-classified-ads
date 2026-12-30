<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAdRequest;
use App\Mail\NewAdSubmitted;
use App\Models\Ad;
use App\Services\AdService;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class AdController extends Controller
{
    public function __construct(protected AdService $adService)
    {
    }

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

        try {
            Mail::to(config('mail.admin_address'))
                ->send(new NewAdSubmitted($ad));

        } catch (Throwable $e) {
            Log::error('Failed to send new ad notification', [
                'ad_id' => $ad->id,
                'error' => $e->getMessage(),
            ]);
        }

        return response()->json([
            'message' => __('Ad created successfully.'),
            'data' => $ad,
        ], 201);
    }

    /**
     * @return LengthAwarePaginator<int, Ad>
     */
    public function getAds(Request $request): LengthAwarePaginator
    {
        $search = $request->string('search')->toString() ?: null;
        $status = $request->string('status')->toString() ?: null;
        $type = $request->string('type')->toString() ?: null;
        $perPage = $request->integer('per_page', 10);

        return $this->adService->getAds($search, $status, $type, $perPage);
    }
}
