<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

abstract class CategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @param  list<int>  $disallowedParentIds
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    protected function baseRules(array $disallowedParentIds = []): array
    {
        $parentRules = ['nullable', 'integer', Rule::exists('categories', 'id')];

        if ($disallowedParentIds !== []) {
            $parentRules[] = Rule::notIn($disallowedParentIds);
        }

        return [
            'title_en' => ['required_without:title_ar', 'nullable', 'string', 'max:255'],
            'title_ar' => ['required_without:title_en', 'nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:5120'],
            'remove_image' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'parent_id' => $parentRules,
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:255'],
            'meta_keywords' => ['nullable', 'string', 'max:255'],
            'meta_image' => ['nullable', 'string', 'max:255'],
            'meta_robots' => ['nullable', 'string', 'max:255'],
            'meta_canonical' => ['nullable', 'string', 'max:255'],
            'meta_author' => ['nullable', 'string', 'max:255'],
            'meta_open_graph_title' => ['nullable', 'string', 'max:255'],
            'meta_open_graph_description' => ['nullable', 'string', 'max:255'],
        ];
    }
}
