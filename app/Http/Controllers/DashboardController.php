<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Support\Facades\Auth; // <-- Taruh di sini

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'auth' => [
                'user' => Auth::user(), // <-- Diubah jadi Auth::user()
            ]
        ]);
    }
}
