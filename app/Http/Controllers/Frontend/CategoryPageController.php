<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use Inertia\Inertia;

class CategoryPageController extends Controller
{
    public function show($slug)
    {
        $category = Category::with('children')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('public_site/categorypage/CategoryPage', [
            'category' => $category
        ]);
    }
}
