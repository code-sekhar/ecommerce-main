<?php

namespace App\Imports;

use App\Models\Product;
use Maatwebsite\Excel\Concerns\ToModel;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Bike;
use App\Models\BikeModel;
use App\Models\HSNCode;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\ToCollection;
use Illuminate\Support\Collection;

class ProductsImport implements ToCollection
{
    public function collection(Collection $rows)
    {
        unset($rows[0]); // Skip Header

        foreach ($rows as $row) {

            if (empty($row[0])) {
                continue;
            }

            // $productName = trim($row[0]);
            // $categoryName = trim($row[1]);
            // $subCategoryName = trim($row[2]);
            // $brandName = trim($row[3]);
            $productName = trim($row[0] ?? '');
            $categoryName = trim($row[1] ?? '');
            $subCategoryName = trim($row[2] ?? '');
            $brandName = trim($row[3] ?? '');
            $bikeName = trim($row[4]?? '');
            $bikeModelName = trim($row[5] ?? '');
            $hsnCode = trim($row[6] ?? '');

            $price = $row[7] ?? 0;
            $discountPrice = $row[8] ?? null;
            $stock = $row[9] ?? 0;

            $sizes = $row[10] ?? null;
            $colors = $row[11] ?? null;

            $mainImage = $row[12] ?? null;
            $galleryImages = $row[13] ?? null;

            $shortDescription = $row[14] ?? null;
            $description = $row[15] ?? null;

            /*
            |--------------------------------------------------------------------------
            | Category
            |--------------------------------------------------------------------------
            */

            $category = Category::where('name', $subCategoryName)
                ->whereNotNull('parent_id')
                ->first();

            if (!$category) {
                continue;
            }

            /*
            |--------------------------------------------------------------------------
            | Brand
            |--------------------------------------------------------------------------
            */

            $brand = null;

            if (!empty($brandName)) {

                $brand = Brand::firstOrCreate(
                    ['name' => $brandName],
                    [
                        'slug' => Str::slug($brandName),
                        'status' => 'active'
                    ]
                );
            }

            /*
            |--------------------------------------------------------------------------
            | Bike
            |--------------------------------------------------------------------------
            */

            $bike = null;

            if (
                !empty($bikeName)
                && strtolower($bikeName) != 'universal'
            ) {

                $bike = Bike::firstOrCreate(
                    ['name' => $bikeName],
                    [
                        'slug' => Str::slug($bikeName),
                        'status' => 'active'
                    ]
                );
            }

            /*
            |--------------------------------------------------------------------------
            | Bike Model
            |--------------------------------------------------------------------------
            */

            $bikeModel = null;

            if (
                !empty($bikeModelName)
                && strtolower($bikeModelName) != 'universal'
            ) {

                $bikeModel = BikeModel::firstOrCreate(
                    [
                        'name' => $bikeModelName
                    ],
                    [
                        'bikes_brand_id' => $bike?->id,
                        'status' => 'active'
                    ]
                );
            }

            /*
            |--------------------------------------------------------------------------
            | HSN
            |--------------------------------------------------------------------------
            */

            $hsn = null;

            if (!empty($hsnCode)) {

                $hsn = HSNCode::firstOrCreate(
                    [
                        'hsn_code' => $hsnCode
                    ]
                );
            }

            /*
            |--------------------------------------------------------------------------
            | Product Exists Check
            |--------------------------------------------------------------------------
            */

            if (
                Product::where('name', $productName)
                    ->exists()
            ) {
                continue;
            }

            Product::create([

                'category_id' => $category->id,

                'brand_id' => $brand?->id,

                'bike_id' => $bike?->id,

                'bike_models_id' => $bikeModel?->id,

                'hsn_code_id' => $hsn?->id,

                'name' => $productName,

                'slug' => Str::slug($productName),

                'price' => $price,

                // 'discount_price' => $discountPrice,
                'discount_price' =>($discountPrice === '' || $discountPrice === null)
                ? null
                : (float) $discountPrice,

                'stock' => $stock,

                'sizes' => !empty($sizes)
                    ? explode(',', $sizes)
                    : null,

                'colors' => !empty($colors)
                    ? explode(',', $colors)
                    : null,

                'images' => $mainImage
                    ? json_encode([$mainImage])
                    : null,

                'images_gallery' => $galleryImages
                    ? json_encode(explode(',', $galleryImages))
                    : null,

                'short_description' => $shortDescription,

                'description' => $description,

                'badge_icon' => 'new',

                'rating' => 0,

                'status' => 'active',

                'is_banner' => 'no',
            ]);
        }
    }
}
