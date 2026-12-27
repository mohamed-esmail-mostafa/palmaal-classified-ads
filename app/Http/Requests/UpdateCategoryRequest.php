<?php

namespace App\Http\Requests;

use App\Models\Category;
use App\Services\CategoryService;
use Illuminate\Contracts\Validation\ValidationRule;

class UpdateCategoryRequest extends CategoryRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $category = $this->route('category');
        $disallowedParentIds = [];

        if ($category instanceof Category) {
            $disallowedParentIds = app(CategoryService::class)->getSubtreeIds($category);
        }

        return $this->baseRules($disallowedParentIds);
    }
}
