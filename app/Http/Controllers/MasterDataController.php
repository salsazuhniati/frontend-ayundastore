<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class MasterDataController extends Controller
{
    public function index()
    {
        return Inertia::render('MasterData', [
            'auth' => [
                'user' => auth()->user(),
            ]
        ]);
    }
}
