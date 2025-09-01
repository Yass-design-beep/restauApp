<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use App\Models\Order;

class KitchenTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function kitchen_can_update_order_status()
    {
        // Création d’un utilisateur cuisine
        /** @var \App\Models\User $kitchen */
        $kitchen = User::factory()->create(['role' => 'kitchen']);

        // Création d’une catégorie & produit
        $category = Category::factory()->create();
        $product = Product::factory()->create(['category_id' => $category->id]);

        // Authentification du cuisinier
        $this->actingAs($kitchen, 'sanctum');

        // Création d’une commande (simulateur serveur)
        $response = $this->postJson('/api/orders', [
            'table_id' => 1,
            'items' => [
                ['product_id' => $product->id, 'quantity' => 1],
            ]
        ]);

        $response->assertStatus(201);
        $orderId = $response['id'];

        // Cuisine récupère les commandes en attente
        $response = $this->getJson('/api/kitchen/orders');
        $response->assertStatus(200)
                 ->assertJsonFragment(['status' => 'pending']);

        // Cuisine met la commande à "ready"
        $response = $this->postJson("/api/kitchen/orders/{$orderId}/status", [
            'status' => 'ready'
        ]);
        $response->assertStatus(200);

        // Vérification DB
        $this->assertDatabaseHas('orders', [
            'id' => $orderId,
            'status' => 'ready'
        ]);

        // Cuisine met ensuite à "served"
        $this->postJson("/api/kitchen/orders/{$orderId}/status", [
            'status' => 'served'
        ])->assertStatus(200);

        $this->assertDatabaseHas('orders', [
            'id' => $orderId,
            'status' => 'served'
        ]);
    }
}
