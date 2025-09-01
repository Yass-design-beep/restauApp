<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index()
    {
        return Order::with('items.product')->latest()->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'table_id' => 'nullable|exists:tables,id',
            'customer_name' => 'nullable|string',
            'items' => 'required|array'
        ]);

        $order = Order::create([
            'code' => strtoupper(Str::random(6)),
            'table_id' => $data['table_id'] ?? null,
            'customer_name' => $data['customer_name'] ?? null,
            'status' => 'pending',
            'created_by' => $request->user()->id,
            'subtotal' => 0,
            'tax_amount' => 0,
            'total' => 0
        ]);

        $subtotal = 0;

        foreach ($data['items'] as $item) {
            $orderItem = OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'qty' => $item['qty'],
                'unit_price' => $item['unit_price'],
                'options' => $item['options'] ?? null,
            ]);
            $subtotal += $item['qty'] * $item['unit_price'];
        }

        $order->update([
            'subtotal' => $subtotal,
            'total' => $subtotal // tu pourras ajouter TVA si besoin
        ]);

        return $order->load('items.product');
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status' => 'required|in:pending,preparing,ready,served,canceled'
        ]);

        $order->update(['status' => $data['status']]);
        return $order;
    }
}
