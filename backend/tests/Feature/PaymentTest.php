<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;

class PaymentTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function cashier_can_pay_an_order()
    {
        // Création d’un caissier
        /** @var \App\Models\User $cashier */
        $cashier = User::factory()->create(['role' => 'cashier']);

        // Création d’un produit
        $category = Category::factory()->create();
        $product = Product::factory()->create(['category_id' => $category->id, 'price' => 2500]);

        // Authentification du caissier
        $this->actingAs($cashier, 'sanctum');

        // Création d’une commande (simulateur serveur)
        $response = $this->postJson('/api/orders', [
            'table_id' => 1,
            'items' => [
                ['product_id' => $product->id, 'quantity' => 2], // total = 5000
            ]
        ]);

        $response->assertStatus(201);
        $orderId = $response['id'];

        // Encaissement de la commande
        $paymentResponse = $this->postJson("/api/orders/{$orderId}/pay", [
            'amount' => 5000,
            'method' => 'cash'
        ]);

        $paymentResponse->assertStatus(200)
                        ->assertJsonFragment(['status' => 'paid']);

        // Vérification DB : paiement enregistré
        $this->assertDatabaseHas('payments', [
            'order_id' => $orderId,
            'amount' => 5000,
            'method' => 'cash'
        ]);

        // Vérification DB : commande marquée comme payée
        $this->assertDatabaseHas('orders', [
            'id' => $orderId,
            'status' => 'paid'
        ]);
    }
}
