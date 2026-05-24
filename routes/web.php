<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MasterDataController;
use App\Http\Controllers\TransaksiController;
use App\Http\Controllers\LaporanController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// 1. Halaman Utama / Landing Page
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// 2. Proteksi Grup Middleware (Auth & Verified) untuk Fitur Internal
Route::middleware(['auth', 'verified'])->group(function () {

    // Route Dashboard Utama
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Route Master Data
    Route::get('/master-data', [MasterDataController::class, 'index'])->name('master-data');

    // Route Transaksi
    Route::get('/transaksi', [TransaksiController::class, 'index'])->name('transaksi');

    // Route Laporan Plat & Inventaris
    Route::get('/laporan', [LaporanController::class, 'index'])->name('laporan');

    Route::get('/pengaturan', function () {
        return Inertia::render('Pengaturan');
    })->name('pengaturan');

    // Route Profile Pengguna
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
