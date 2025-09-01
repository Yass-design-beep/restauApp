<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Burgers', 'order_index' => 1],
            ['name' => 'Pizzas', 'order_index' => 2],
            ['name' => 'Boissons', 'order_index' => 3],
            ['name' => 'Desserts', 'order_index' => 4],
        ];

        foreach ($categories as $cat) {
            Category::create($cat);
        }
    }
}
