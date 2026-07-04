<?php

namespace Database\Seeders;
use App\Models\Category;
use Illuminate\Support\Str;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //  Main Categories
        $bikeAccessories = Category::create([
            'name' => 'Bike Accessories',
            'slug' => Str::slug('Bike Accessories'),
        ]);

        $bikeProtection = Category::create([
            'name' => 'Bike Protection',
            'slug' => Str::slug('Bike Protection'),
        ]);

        $ridingGears = Category::create([
            'name' => 'Riding Gears',
            'slug' => Str::slug('Riding Gears'),
        ]);

        $luggage = Category::create([
            'name' => 'Luggage Touring Setup',
            'slug' => Str::slug('Luggage Touring Setup'),
        ]);

        $performance = Category::create([
            'name' => 'Performance Parts',
            'slug' => Str::slug('Performance Parts'),
        ]);

        $oil = Category::create([
            'name' => 'Lubrication Oil',
            'slug' => Str::slug('Lubrication Oil'),
        ]);

        // Subcategories

        // Bike Accessories
        $this->createSub($bikeAccessories->id, [
            'Fog Lights',
            'Head Lights',
            'Indicators',
            'Others'
        ]);

        // Bike Protection
        $this->createSub($bikeProtection->id, [
            'Crash Guards',
            'Saddle Stay',
            'Top Rack',
            'Radiator Grill',
            'Headlight Grill',
            'Engine Guard',
            'Side Stand Extender',
            'Handle Riser',
            'Frame Sliders',
            'Lever Guard',
            'Others'
        ]);

        // Riding Gears
        $this->createSub($ridingGears->id, [
            'Helmets',
            'Jackets',
            'Pants',
            'Gloves',
            'Boots',
            'Balaclava / Bandanas',
            'Jersey',
            'Rain Suits',
            'Thermals',
            'Baselayers',
            'Knee & Elbow Guards',
            'Combinations',
            'Volging Setups'
        ]);

        // Luggage
        $this->createSub($luggage->id, [
            'Hard Luggage',
            'Thigh Bag',
            'Bag Pack',
            'Saddle Bags',
            'Trail Bags',
            'Tank Bags',
            'Handle Bag'
        ]);

        // Performance
        $this->createSub($performance->id, [
            'Performance Spark Plugs',
            'Performance Air Filter',
            'ECU',
            'Others'
        ]);

        // Oil
        $this->createSub($oil->id, [
            'Engine Oil',
            'Chain Clean and Lube',
            'Helmet Cleaner',
            'A to Z Spray',
            'Colour Spray',
            'Others'
        ]);
    }

    private function createSub($parentId, $items)
    {
        foreach ($items as $item) {
            Category::create([
                'name' => $item,
                'slug' => Str::slug($item . '-' . $parentId),
                'parent_id' => $parentId
            ]);
        }
    }
}
