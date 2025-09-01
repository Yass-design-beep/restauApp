<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'category_id' => 1,
                'name' => 'Cheese Burger',
                'description' => 'Burger avec steak, fromage, salade et sauce.',
                'price' => 2500,
                'photo_url' => 'https://via.placeholder.com/150',
            ],
            [
                'category_id' => 1,
                'name' => 'Double Burger',
                'description' => 'Double steak, fromage, sauce spéciale.',
                'price' => 3500,
                'photo_url' => 'https://via.placeholder.com/150',
            ],
            [
                'category_id' => 2,
                'name' => 'Pizza Margherita',
                'description' => 'Tomate, mozzarella, basilic frais.',
                'price' => 5000,
                'photo_url' => 'https://via.placeholder.com/150',
            ],
            [
                'category_id' => 3,
                'name' => 'Coca Cola',
                'description' => 'Boisson gazeuse 33cl.',
                'price' => 1000,
                'photo_url' => 'https://via.placeholder.com/150',
            ],
            [
                'category_id' => 4,
                'name' => 'Tiramisu',
                'description' => 'Dessert italien au café.',
                'price' => 2000,
                'photo_url' => 'https://via.placeholder.com/150',
            ],
        ];

        foreach ($products as $prod) {
            Product::create($prod);
        }
    }
}
