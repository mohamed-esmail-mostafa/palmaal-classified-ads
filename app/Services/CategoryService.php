<?php

namespace App\Services;

use App\Models\Category;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CategoryService
{
    public function __construct(protected CloudinaryService $cloudinaryService) {}

    /**
     * Return all root categories with their nested children hierarchy.
     *
     * @return Collection<int, Category>
     */
    public function getAllCategories(): Collection
    {
        $allCategories = Category::query()
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get();

        return $this->buildTree($allCategories);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function storeCategory(array $data, ?UploadedFile $image = null): Category
    {
        $attributes = $this->prepareAttributes($data);
        $title = $attributes['title_en'] ?? $attributes['title_ar'] ?? 'category';

        if ($image instanceof UploadedFile) {
            $uploaded = $this->uploadCategoryImage($image);
            $attributes['image'] = $uploaded['url'];
            $attributes['image_id'] = $uploaded['public_id'];
        }

        return Category::query()->create([
            ...$attributes,
            'slug' => $this->generateUniqueSlug($title),
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateCategory(Category $category, array $data, ?UploadedFile $image = null): Category
    {
        $attributes = $this->prepareAttributes($data, $category);
        $title = $attributes['title_en'] ?? $attributes['title_ar'] ?? 'category';
        $removeImage = filter_var($data['remove_image'] ?? false, FILTER_VALIDATE_BOOLEAN);

        if ($image instanceof UploadedFile) {
            $uploaded = $this->uploadCategoryImage($image);
            $this->deleteCategoryImage($category);
            $attributes['image'] = $uploaded['url'];
            $attributes['image_id'] = $uploaded['public_id'];
        } elseif ($removeImage) {
            $this->deleteCategoryImage($category);
            $attributes['image'] = null;
            $attributes['image_id'] = null;
        }

        $category->update([
            ...$attributes,
            'slug' => $this->generateUniqueSlug($title, $category->id),
        ]);

        return $category->fresh() ?? $category;
    }

    public function deleteCategory(Category $category): void
    {
        $subtreeIds = $this->getSubtreeIds($category);
        $categoriesToDelete = Category::query()->whereIn('id', $subtreeIds)->get();

        foreach ($categoriesToDelete as $item) {
            $this->deleteCategoryImage($item);
        }

        $category->delete();
    }

    /**
     * Return IDs of the category and all of its descendants.
     *
     * @return list<int>
     */
    public function getSubtreeIds(Category $category): array
    {
        $allCategories = Category::query()->select(['id', 'parent_id'])->get();
        $childrenByParent = $allCategories->groupBy('parent_id');

        $ids = [];
        $queue = [(int) $category->id];

        while ($queue !== []) {
            $currentId = array_shift($queue);

            if (in_array($currentId, $ids, true)) {
                continue;
            }

            $ids[] = $currentId;

            foreach ($childrenByParent->get($currentId, collect()) as $child) {
                $queue[] = (int) $child->id;
            }
        }

        return $ids;
    }

    /**
     * @param  Collection<int, Category>  $categories
     * @return Collection<int, Category>
     */
    private function buildTree(Collection $categories, ?int $parentId = null): Collection
    {
        $grouped = $categories->groupBy('parent_id');

        $buildBranch = function (?int $currentParentId) use (&$buildBranch, $grouped): Collection {
            /** @var Collection<int, Category> $branch */
            $branch = $grouped->get($currentParentId, new Collection);

            return $branch->map(function (Category $category) use (&$buildBranch): Category {
                $category->setRelation('children', $buildBranch((int) $category->id));

                return $category;
            })->values();
        };

        return $buildBranch($parentId);
    }

    private function generateUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $slug = Str::slug($title);

        if (empty($slug)) {
            $slug = 'category';
        }

        $originalSlug = $slug;
        $counter = 1;

        while (
            Category::query()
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
     * @return array{url: string, public_id: string}
     */
    private function uploadCategoryImage(UploadedFile $image): array
    {
        $uploaded = $this->cloudinaryService->uploadToCloudinary($image, 'categories');

        if (! $uploaded) {
            throw ValidationException::withMessages([
                'image' => __('Failed to upload image to Cloudinary.'),
            ]);
        }

        return $uploaded;
    }

    private function deleteCategoryImage(Category $category): void
    {
        $publicId = $category->image_id
            ?? $this->cloudinaryService->extractPublicIdFromUrl($category->image);

        if ($publicId) {
            $this->cloudinaryService->deleteFromCloudinary($publicId);
        }
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function prepareAttributes(array $data, ?Category $existing = null): array
    {
        $parentId = array_key_exists('parent_id', $data)
            ? ($data['parent_id'] === null || $data['parent_id'] === '' ? null : (int) $data['parent_id'])
            : $existing?->parent_id;

        $sortOrder = array_key_exists('sort_order', $data)
            ? ($data['sort_order'] === null || $data['sort_order'] === '' ? 0 : (int) $data['sort_order'])
            : ($existing !== null ? $existing->sort_order : 0);

        $isActive = array_key_exists('is_active', $data)
            ? filter_var($data['is_active'], FILTER_VALIDATE_BOOLEAN)
            : ($existing !== null ? $existing->is_active : true);

        return [
            'title_en' => $this->normalizeString($data, 'title_en', $existing?->title_en),
            'title_ar' => $this->normalizeString($data, 'title_ar', $existing?->title_ar),
            'description' => $this->normalizeString($data, 'description', $existing?->description),
            'is_active' => $isActive,
            'sort_order' => $sortOrder,
            'parent_id' => $parentId,
            'meta_title' => $this->normalizeString($data, 'meta_title', $existing?->meta_title),
            'meta_description' => $this->normalizeString($data, 'meta_description', $existing?->meta_description),
            'meta_keywords' => $this->normalizeString($data, 'meta_keywords', $existing?->meta_keywords),
            'meta_image' => $this->normalizeString($data, 'meta_image', $existing?->meta_image),
            'meta_robots' => $this->normalizeString($data, 'meta_robots', $existing?->meta_robots) ?? 'index, follow',
            'meta_canonical' => $this->normalizeString($data, 'meta_canonical', $existing?->meta_canonical),
            'meta_author' => $this->normalizeString($data, 'meta_author', $existing?->meta_author),
            'meta_open_graph_title' => $this->normalizeString($data, 'meta_open_graph_title', $existing?->meta_open_graph_title),
            'meta_open_graph_description' => $this->normalizeString($data, 'meta_open_graph_description', $existing?->meta_open_graph_description),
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



    public function getCategoryChildren($slug){
        return Category::with('children')->where('slug',$slug)->firstOrFail();
       
    }
}
