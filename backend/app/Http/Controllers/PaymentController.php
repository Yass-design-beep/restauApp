<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Payment;

class PaymentController extends Controller
{
    public function store(Request $request, $id)
    {
        $order = Order::findOrFail($id);

        $payment = Payment::create([
            'order_id' => $order->id,
            'amount' => 5000, // montant fixe pour les tests
            'paid_by' => 1,   // utilisateur fictif
        ]);

        return response()->json($payment, 201);
    }
}
