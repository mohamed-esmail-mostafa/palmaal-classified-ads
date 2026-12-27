<?php

namespace App\Services;

use App\Models\Place;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Str;

class PlaceService
{
    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $slug = Str::slug($name);

        // Fallback if the name produces an empty slug
        if (empty($slug)) {
            $slug = 'place';
        }

        $originalSlug = $slug;
        $counter = 1;

        while (
            Place::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $originalSlug.'-'.$counter;
            $counter++;
        }

        return $slug;
    }

    /**
     * @return Collection<int, Place>
     */
    public function getPlaces(): Collection
    {
        return Place::query()->orderByDesc('id')->get();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function storePlace(array $data): Place
    {
        $attributes = $this->prepareAttributes($data);
        $name = $attributes['name_en'] ?? $attributes['name_ar'] ?? 'place';

        return Place::query()->create([
            ...$attributes,
            'slug' => $this->generateUniqueSlug($name),
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updatePlace(array $data, string $slug): Place
    {
        $place = $this->getPlace($slug);
        $attributes = $this->prepareAttributes($data, $place);
        $name = $attributes['name_en'] ?? $attributes['name_ar'] ?? 'place';

        $place->update([
            ...$attributes,
            'slug' => $this->generateUniqueSlug($name, $place->id),
        ]);

        return $place->fresh() ?? $place;
    }

    public function deletePlace(Place $place): void
    {
        $place->delete();
    }

    public function getPlace(string $slug): Place
    {
        return Place::query()->where('slug', $slug)->firstOrFail();
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array{name_en: string|null, name_ar: string|null, description: string|null, address: string|null, latitude: string|null, longitude: string|null}
     */
    private function prepareAttributes(array $data, ?Place $existing = null): array
    {
        return [
            'name_en' => $this->normalizeField($data, 'name_en', $existing?->name_en),
            'name_ar' => $this->normalizeField($data, 'name_ar', $existing?->name_ar),
            'description' => $this->normalizeField($data, 'description', $existing?->description),
            'address' => $this->normalizeField($data, 'address', $existing?->address),
            'latitude' => $this->normalizeField($data, 'latitude', $existing?->latitude),
            'longitude' => $this->normalizeField($data, 'longitude', $existing?->longitude),
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function normalizeField(array $data, string $key, ?string $fallback): ?string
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
