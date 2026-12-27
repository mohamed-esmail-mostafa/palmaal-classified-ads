<?php

namespace App\Services;

use App\Models\Banner;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;

class BannerService
{
    public function __construct(protected CloudinaryService $cloudinaryService) {}

    /**
     * @return Collection<int, Banner>
     */
    public function getAllBanners(): Collection
    {
        return Banner::query()
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function storeBanner(array $data, UploadedFile $image): Banner
    {
        $uploaded = $this->uploadBannerImage($image);
        $attributes = $this->prepareAttributes($data);

        return Banner::query()->create([
            ...$attributes,
            'image' => $uploaded['url'],
            'image_id' => $uploaded['public_id'],
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateBanner(Banner $banner, array $data, ?UploadedFile $image = null): Banner
    {
        $attributes = $this->prepareAttributes($data, $banner);

        if ($image instanceof UploadedFile) {
            $uploaded = $this->uploadBannerImage($image);
            $this->deleteBannerImage($banner);
            $attributes['image'] = $uploaded['url'];
            $attributes['image_id'] = $uploaded['public_id'];
        }

        $banner->update($attributes);

        return $banner->fresh() ?? $banner;
    }

    public function deleteBanner(Banner $banner): void
    {
        $this->deleteBannerImage($banner);
        $banner->delete();
    }

    /**
     * @return array{url: string, public_id: string}
     */
    private function uploadBannerImage(UploadedFile $image): array
    {
        $uploaded = $this->cloudinaryService->uploadToCloudinary($image, 'banners');

        if (! $uploaded) {
            throw ValidationException::withMessages([
                'image' => __('Failed to upload image to Cloudinary.'),
            ]);
        }

        return $uploaded;
    }

    private function deleteBannerImage(Banner $banner): void
    {
        $publicId = $banner->image_id
            ?: $this->cloudinaryService->extractPublicIdFromUrl($banner->image);

        if ($publicId) {
            $this->cloudinaryService->deleteFromCloudinary($publicId);
        }
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function prepareAttributes(array $data, ?Banner $existing = null): array
    {
        $sortOrder = array_key_exists('sort_order', $data)
            ? ($data['sort_order'] === null || $data['sort_order'] === '' ? 0 : (int) $data['sort_order'])
            : ($existing !== null ? $existing->sort_order : 0);

        $isActive = array_key_exists('is_active', $data)
            ? filter_var($data['is_active'], FILTER_VALIDATE_BOOLEAN)
            : ($existing !== null ? $existing->is_active : true);

        return [
            'title' => $this->normalizeString($data, 'title', $existing?->title) ?? '',
            'description' => $this->normalizeString($data, 'description', $existing?->description),
            'button_text' => $this->normalizeString($data, 'button_text', $existing?->button_text),
            'button_url' => $this->normalizeString($data, 'button_url', $existing?->button_url),
            'sort_order' => $sortOrder,
            'is_active' => $isActive,
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function normalizeString(array $data, string $key, ?string $fallback): ?string
    {
        if (! array_key_exists($key, $data)) {
            return $fallback;
        }

        $value = $data[$key];

        if ($value === null || $value === '') {
            return null;
        }

        return is_scalar($value) ? trim((string) $value) : $fallback;
    }
}
