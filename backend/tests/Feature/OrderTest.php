<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;

class OrderTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function cashier_can_create_an_order()
    {
        $user = User::factory()->create();
        $category = Category::factory()->create();
        $product = Product::factory()->create(['category_id' => $category->id]);

        /** @var \App\Models\User $user */
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');

        $response = $this->postJson('/api/orders', [
            'table_id' => 1,
            'items' => [
                ['product_id' => $product->id, 'quantity' => 2],
            ]
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('orders', ['table_id' => 1]);
    }
}
