<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class StrukController extends Controller
{
    public function show(Request $request, Order $order): View
    {
        $user = $request->user();

        if ($user->role !== 'admin' && $order->user_id !== $user->id) {
            abort(403);
        }

        $order->load(['items', 'payment', 'user']);

        return view('struk', ['order' => $order]);
    }
}
