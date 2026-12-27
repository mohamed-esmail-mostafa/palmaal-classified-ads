<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBannerRequest;
use App\Http\Requests\UpdateBannerRequest;
use App\Models\Banner;
use App\Services\BannerService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class BannerController extends Controller
{
    public function __construct(protected BannerService $bannerService) {}

    public function adminBannersPage(): Response
    {
        return Inertia::render('banners/index', [
            'banners' => $this->bannerService->getAllBanners(),
        ]);
    }

    public function store(StoreBannerRequest $request): RedirectResponse
    {
        /** @var UploadedFile $image */
        $image = $request->file('image');

        $this->bannerService->storeBanner(
            $request->validated(),
            $image
        );

        return back();
    }

    public function update(UpdateBannerRequest $request, Banner $banner): RedirectResponse
    {
        $this->bannerService->updateBanner(
            $banner,
            $request->validated(),
            $request->file('image')
        );

        return back();
    }

    public function destroy(Banner $banner): RedirectResponse
    {
        $this->bannerService->deleteBanner($banner);

        return back();
    }
}
