<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\KitchenController;
use App\Http\Controllers\PaymentController;

// Auth
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Orders
Route::post('/orders', [OrderController::class, 'store']);   // créer une commande
Route::get('/orders', [OrderController::class, 'index']);    // lister les commandes
Route::get('/orders/{id}', [OrderController::class, 'show']); // voir une commande

// Paiement
Route::post('/orders/{id}/pay', [PaymentController::class, 'store']);

// Kitchen (cuisine)
Route::get('/kitchen/orders', [KitchenController::class, 'index']); // commandes en attente
Route::patch('/kitchen/orders/{id}/status', [KitchenController::class, 'updateStatus']); // mise à jour statut
