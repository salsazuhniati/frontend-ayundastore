<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth; // <-- Taruh di sini

class LaporanController extends Controller
{
    public function index()
    {
        return Inertia::render('Laporan', [
            'auth' => [
                'user' => Auth::user(), // <-- Diubah jadi Auth::user()
            ]
        ]);
    }
}
