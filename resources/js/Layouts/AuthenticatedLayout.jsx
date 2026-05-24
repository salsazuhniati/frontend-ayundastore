import React, { useState } from "react";
import Dropdown from "@/Components/Dropdown";
import { Link, usePage, router } from "@inertiajs/react"; // Menambahkan router untuk handle submit search
import {
    LayoutDashboard,
    Database,
    ReceiptText,
    User,
    FileText,
    Settings,
    Bell,
    Search,
} from "lucide-react";

export default function AuthenticatedLayout({ children }) {
    // Mengambil props secara aman dengan destructuring bawaan Inertia
    const { auth } = usePage().props;
    const user = auth?.user;

    // State untuk Search Bar
    const [searchQuery, setSearchQuery] = useState("");

    // Mock Data Notifikasi (Bisa kamu sesuaikan nanti)
    const notifications = [
        {
            id: 1,
            text: "Stok Keyboard Mechanical tersisa 1 unit (Kritis)!",
            time: "5 menit yang lalu",
            type: "error",
        },
        {
            id: 2,
            text: "Wireless Mouse Logitech tersisa 5 unit.",
            time: "1 jam yang lalu",
            type: "warning",
        },
        {
            id: 3,
            text: "25 Unit Laptop ASUS berhasil ditambahkan.",
            time: "2 jam yang lalu",
            type: "success",
        },
    ];

    // Fungsi handle pencarian saat menekan tombol Enter
    const handleSearchSubmit = (e) => {
        if (e.key === "Enter") {
            // Mengirim query search ke URL halaman yang sedang aktif saat ini secara dinamis
            router.get(
                window.location.pathname,
                { search: searchQuery },
                { preserveState: true },
            );
        }
    };

    // Data menu navigasi gabungan untuk Sidebar (Desktop) & Bottom Nav (Mobile)
    const navigationMenu = [
        {
            name: "Dashboard",
            icon: <LayoutDashboard size={18} />,
            routeName: "dashboard",
        },
        {
            name: "Master Data",
            icon: <Database size={18} />,
            routeName: "master-data",
        },
        {
            name: "Transaksi",
            icon: <ReceiptText size={18} />,
            routeName: "transaksi",
        },
        {
            name: "Laporan",
            icon: <FileText size={18} />,
            routeName: "laporan",
        },
        {
            name: "Pengaturan",
            icon: <Settings size={18} />,
            routeName: "pengaturan",
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex font-['Poppins',sans-serif]">
            {/* ====================================================
                1. SIDEBAR KIRI (DESKTOP ONLY) - hidden di mobile
               ==================================================== */}
            <aside className="hidden lg:flex w-64 bg-white border-r border-gray-100 flex-col fixed h-full z-20">
                {/* Logo Section */}
                <div className="h-20 flex items-center px-6 gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-200">
                        <Database size={20} />
                    </div>
                    <span className="text-xl font-bold text-gray-800 tracking-wide">
                        Warehouse{" "}
                        <span className="text-blue-600">Ayunda Store</span>
                    </span>
                </div>

                {/* Navigation Menus */}
                <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
                    {navigationMenu.map((menu) => {
                        const isActive = route().current(menu.routeName);
                        return (
                            <Link
                                key={menu.routeName}
                                href={route(menu.routeName)}
                                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                                    isActive
                                        ? "bg-blue-50 text-blue-600 font-semibold"
                                        : "text-gray-400 hover:bg-gray-50 hover:text-gray-700"
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    {menu.icon}
                                    <span className="text-sm">{menu.name}</span>
                                </div>
                                {isActive && (
                                    <span className="text-xs font-bold">❯</span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer Sidebar */}
                <div className="p-4 border-t border-gray-50 text-xs text-gray-400 text-center">
                    &copy; 2026 Admin Panel v1.0
                </div>
            </aside>

            {/* ====================================================
                2. AREA SEBELAH KANAN (HEADER + KONTEN UTAMA) 
               ==================================================== */}
            <div className="flex-1 flex flex-col pl-0 lg:pl-64 min-w-0">
                {/* ================= HEADER ATAS ================= */}
                <header className="h-20 bg-white border-b border-gray-50 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10">
                    <div>
                        <h2 className="text-base lg:text-xl font-bold text-gray-800 truncate max-w-[180px] sm:max-w-none">
                            {route().current("dashboard") && "Dashboard"}
                            {route().current("master-data") && "Master Data"}
                            {route().current("transaksi") &&
                                "Riwayat Transaksi"}
                            {route().current("laporan") && "Laporan"}
                            {route().current("pengaturan") && "Pengaturan"}
                        </h2>
                    </div>

                    {/* Bagian Kanan Header */}
                    <div className="flex items-center gap-3 lg:gap-6">
                        {/* Search Bar - Sudah Berfungsi Aktif */}
                        <div className="relative hidden md:block">
                            <Search
                                className="absolute left-3 top-2.5 text-gray-400"
                                size={16}
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearchSubmit}
                                placeholder="Cari data... (Tekan Enter)"
                                className="pl-9 pr-4 py-1.5 bg-gray-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:outline-none w-56 transition-all"
                            />
                        </div>

                        {/* Lonceng Notifikasi - Sekarang Menggunakan Dropdown Interaktif */}
                        <div className="relative">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none cursor-pointer">
                                        <Bell size={20} />
                                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content width="80" align="right">
                                    <div className="p-3 border-b border-gray-50">
                                        <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                                            Notifikasi Logistik
                                        </p>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                                        {notifications.map((notif) => (
                                            <div
                                                key={notif.id}
                                                className="p-3 hover:bg-gray-50 transition-colors text-left"
                                            >
                                                <p
                                                    className={`text-xs font-medium ${
                                                        notif.type === "error"
                                                            ? "text-rose-600"
                                                            : notif.type ===
                                                                "warning"
                                                              ? "text-amber-600"
                                                              : "text-gray-700"
                                                    }`}
                                                >
                                                    {notif.text}
                                                </p>
                                                <span className="text-[10px] text-gray-400 block mt-1">
                                                    {notif.time}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-2 border-t border-gray-50 text-center">
                                        <button className="text-[11px] text-blue-600 font-medium hover:underline w-full">
                                            Tandai semua telah dibaca
                                        </button>
                                    </div>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>

                        {/* Dropdown User */}
                        <div className="relative">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button
                                        type="button"
                                        className="flex items-center gap-3 focus:outline-none cursor-pointer hover:opacity-85 transition-opacity"
                                    >
                                        <div className="text-right hidden sm:block">
                                            <p className="text-sm font-semibold text-gray-800">
                                                {user?.name || "Admin"}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                {user?.email ||
                                                    "admin@warehouse.com"}
                                            </p>
                                        </div>
                                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold uppercase shadow-sm">
                                            {user?.name ? (
                                                user.name.charAt(0)
                                            ) : (
                                                <User size={18} />
                                            )}
                                        </div>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route("profile.edit")}>
                                        Profil Saya
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                        className="text-rose-600 w-full text-left"
                                    >
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </header>

                {/* ================= AREA KONTEN UTAMA ================= */}
                <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8">
                    {children}
                </main>
            </div>

            {/* ====================================================
                3. BOTTOM NAVIGATION (MOBILE ONLY)
               ==================================================== */}
            <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] rounded-t-[28px] px-2 pt-3 pb-5 z-40">
                <nav className="flex items-center justify-around">
                    {navigationMenu.map((menu) => {
                        const isActive = route().current(menu.routeName);
                        return (
                            <Link
                                key={menu.routeName}
                                href={route(menu.routeName)}
                                className={`flex flex-col items-center justify-center gap-1 transition-colors duration-200 min-w-[64px] ${
                                    isActive
                                        ? "text-blue-600 font-semibold"
                                        : "text-gray-400 hover:text-gray-600"
                                }`}
                            >
                                <div
                                    className={`transition-transform duration-200 ${isActive ? "scale-110 text-blue-600" : "text-gray-400"}`}
                                >
                                    {menu.icon}
                                </div>
                                <span className="text-[10px] tracking-wide">
                                    {menu.name.split(" ")[0]}
                                </span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
