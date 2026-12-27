<?php

namespace App\Services;

use App\Models\Ad;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;
use Illuminate\Database\Eloquent\Builder;

class AdService
{
    public function __construct(protected CloudinaryService $cloudinaryService) {}

    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, UploadedFile>  $images
     */
    public function create(array $data, array $images = [], ?User $user = null): Ad
    {
        $uploadedPublicIds = [];

        try {
            return DB::transaction(function () use ($data, $images, $user, &$uploadedPublicIds): Ad {
                $title = $this->normalizeString($data, 'title') ?? 'ad';
                $browserId = $user === null
                    ? ($this->normalizeString($data, 'browser_id') ?? $this->generateBrowserId())
                    : null;

                $requestedReference = $this->normalizeString($data, 'reference_number');
                $referenceNumber = $this->resolveUniqueReferenceNumber($requestedReference, $browserId);

                $ad = Ad::query()->create([
                    'user_id' => $user?->id,
                    'category_id' => $this->normalizeInt($data, 'category_id'),
                    'place_id' => $this->normalizeInt($data, 'place_id'),
                    'reference_number' => $referenceNumber,
                    'browser_id' => $browserId,
                    'name' => $this->normalizeString($data, 'name') ?? $user?->name,
                    'email' => $this->normalizeString($data, 'email') ?? $user?->email,
                    'phone' => $this->normalizeString($data, 'phone'),
                    'whatsup' => $this->normalizeString($data, 'whatsup'),
                    'title' => $title,
                    'slug' => $this->generateUniqueSlug($title),
                    'price' => $this->normalizeDecimal($data, 'price'),
                    'description' => $this->normalizeString($data, 'description'),
                    'type' => $this->normalizeType($data),
                    'featured' => false,
                    'published' => false,
                    'status' => 'pending',
                ]);

                foreach ($images as $image) {
                    $uploaded = $this->cloudinaryService->uploadToCloudinary($image, 'ads');

                    if (! $uploaded) {
                        throw ValidationException::withMessages([
                            'images' => __('Failed to upload image to Cloudinary.'),
                        ]);
                    }

                    $uploadedPublicIds[] = $uploaded['public_id'];

                    $ad->images()->create([
                        'image' => $uploaded['url'],
                        'image_id' => $uploaded['public_id'],
                        'type' => 'image',
                        'size' => (string) ($image->getSize() ?: 0),
                    ]);
                }

                return $ad->load(['images', 'category', 'place']);
            });
        } catch (Throwable $e) {
            foreach ($uploadedPublicIds as $publicId) {
                $this->cloudinaryService->deleteFromCloudinary($publicId);
            }

            throw $e;
        }
    }

    private function generateUniqueSlug(string $title): string
    {
        $slug = Str::slug($title);

        if (empty($slug)) {
            $slug = 'ad';
        }

        $originalSlug = $slug;
        $counter = 1;

        while (Ad::query()->where('slug', $slug)->exists()) {
            $slug = $originalSlug.'-'.$counter;
            $counter++;
        }

        return $slug;
    }

    private function generateBrowserId(): string
    {
        return 'BRW-'.strtoupper(Str::random(12));
    }

    private function resolveUniqueReferenceNumber(?string $requestedReference, ?string $browserId): string
    {
        $candidate = $requestedReference;

        if ($candidate !== null && ! Ad::query()->where('reference_number', $candidate)->exists()) {
            return $candidate;
        }

        $prefix = $browserId !== null ? Str::upper(Str::limit(preg_replace('/[^A-Za-z0-9]/', '', $browserId) ?: 'BRW', 10, '')) : 'AD';

        do {
            $generated = $prefix.'-'.now()->format('Ymd').'-'.strtoupper(Str::random(6));
        } while (Ad::query()->where('reference_number', $generated)->exists());

        return $generated;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function normalizeString(array $data, string $key): ?string
    {
        if (! array_key_exists($key, $data)) {
            return null;
        }

        $value = $data[$key];

        if ($value === null || $value === '') {
            return null;
        }

        return is_scalar($value) ? trim((string) $value) : null;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function normalizeInt(array $data, string $key): ?int
    {
        if (! array_key_exists($key, $data)) {
            return null;
        }

        $value = $data[$key];

        if ($value === null || $value === '') {
            return null;
        }

        return is_numeric($value) ? (int) $value : null;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function normalizeDecimal(array $data, string $key): ?string
    {
        if (! array_key_exists($key, $data)) {
            return null;
        }

        $value = $data[$key];

        if ($value === null || $value === '') {
            return null;
        }

        return is_numeric($value) ? number_format((float) $value, 2, '.', '') : null;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function normalizeType(array $data): string
    {
        $type = $data['type'] ?? 'free';

        return $type === 'paid' ? 'paid' : 'free';
    }



    public function getAds(?string $search = null)
{
    return Ad::query()
        ->with('images')
        ->when($search, function (Builder $query, string $search) {
            $query->where(function (Builder $query) use ($search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('reference_number', 'like', "%{$search}%")
                    ->orWhere('name', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();
}
}
