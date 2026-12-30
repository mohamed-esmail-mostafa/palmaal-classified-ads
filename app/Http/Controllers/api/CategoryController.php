<?php

namespace App\Http\Controllers\api;
use App\Http\Controllers\Controller;
use App\Services\CategoryService;

class CategoryController extends Controller
{
    public function __construct(protected CategoryService $categoryService) {}

    public function getCategories()
    {
        return response()->json([
            'data' => $this->categoryService->getAllCategories(),
        ]);
    }

    public function getCategoryChildren($slug){

        $category = $this->categoryService->getCategoryChildren($slug);
        return response()->json([
            'data'=> $category,
        ]);
    }
}
