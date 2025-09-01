<?php

namespace App\Http\Controllers;

use App\Models\Order;

class KitchenController extends Controller
{
    public function index()
    {
        return Order::with('items.product')
            ->whereIn('status', ['pending', 'preparing'])
            ->orderBy('created_at')
            ->get();
    }
}
