<?php

namespace App\Http\Controllers\web;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Models\Category;
use App\Services\CategoryService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function __construct(protected CategoryService $categoryService) {}

    public function CategoriesPage(): Response
    {
        return Inertia::render('categories/index', [
            'categories' => $this->categoryService->getAllCategories(),
        ]);
    }

    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $this->categoryService->storeCategory(
            $request->validated(),
            $request->file('image')
        );

        return back();
    }

    public function update(UpdateCategoryRequest $request, Category $category): RedirectResponse
    {
        $this->categoryService->updateCategory(
            $category,
            $request->validated(),
            $request->file('image')
        );

        return back();
    }

    public function destroy(Category $category): RedirectResponse
    {
        $this->categoryService->deleteCategory($category);

        return back();
    }


    // showSubCategories
    public function showSubCategories($slug){
    
        return Inertia::render('categories/children',['slug' => $slug]);
    }
}
