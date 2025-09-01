<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin Manager',
            'email' => 'admin@restaurant.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'phone' => '770000000',
        ]);

        User::create([
            'name' => 'Caissier 1',
            'email' => 'cashier@restaurant.com',
            'password' => Hash::make('password'),
            'role' => 'cashier',
            'phone' => '771111111',
        ]);

        User::create([
            'name' => 'Cuisinier 1',
            'email' => 'kitchen@restaurant.com',
            'password' => Hash::make('password'),
            'role' => 'kitchen',
            'phone' => '772222222',
        ]);
    }
}
