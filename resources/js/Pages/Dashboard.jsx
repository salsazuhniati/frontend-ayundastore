import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { ArrowUpRight, ArrowDownRight, AlertCircle } from "lucide-react";

export default function Dashboard({ auth }) {
    // Data Dummy untuk Aktivitas Terbaru
    const recentActivities = [
        {
            id: 1,
            type: "in",
            title: "Barang Masuk",
            item: "Laptop Dell Inspiron 15",
            qty: 10,
            time: "2 jam lalu",
        },
        {
            id: 2,
            type: "out",
            title: "Barang Keluar",
            item: "Office Chair Ergonomic",
            qty: 5,
            time: "3 jam lalu",
        },
        {
            id: 3,
            type: "alert",
            title: "Update Stok",
            item: "Wireless Mouse Logitech",
            qty: 15,
            time: "5 jam lalu",
        },
        {
            id: 4,
            type: "in",
            title: "Barang Masuk",
            item: 'Monitor 27" 4K',
            qty: 8,
            time: "1 hari lalu",
        },
        {
            id: 5,
            type: "out",
            title: "Barang Keluar",
            item: "Keyboard Mechanical",
            qty: 3,
            time: "1 hari lalu",
        },
    ];

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard" />

            {/* CONTAINER UTAMA */}
            <div className="space-y-6 sm:space-y-8 text-slate-600 font-['Poppins',sans-serif] p-4 sm:p-0">
                {/* ================= 1. STATS CARDS (RESPONSIVE VIEW) ================= */}
                {/* Di mobile (default) pakai flex-col dengan gap kecil. Di desktop (sm ke atas) otomatis jadi Grid 4 Kolom */}
                <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 xl:grid-cols-4 sm:gap-4 lg:gap-6">
                    {/* Card 1: Total Barang */}
                    {/* Menggunakan `flex items-center justify-between` agar layoutnya horizontal di mobile sesuai mockup */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100/70 sm:border-slate-50/80 shadow-sm flex items-center lg:flex-col lg:items-start justify-between lg:justify-start gap-4">
                        <div className="order-1 lg:order-2">
                            <p className="text-xs font-medium text-slate-400">
                                Total Barang
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5 sm:mt-1">
                                1.248
                            </h3>
                            <span className="text-[11px] text-emerald-500 font-medium mt-0.5 inline-block">
                                +12% dari bulan lalu
                            </span>
                        </div>
                        <div className="order-2 lg:order-1 w-12 h-12 rounded-xl sm:rounded-2xl bg-[#3B82F6] flex items-center justify-center text-white shadow-md sm:shadow-lg shadow-blue-100 shrink-0">
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 2: Stok Menipis */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100/70 sm:border-slate-50/80 shadow-sm flex items-center lg:flex-col lg:items-start justify-between lg:justify-start gap-4">
                        <div className="order-1 lg:order-2">
                            <p className="text-xs font-medium text-slate-400">
                                Stok Menipis
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5 sm:mt-1">
                                23
                            </h3>
                            <span className="text-[11px] text-amber-500 font-medium mt-0.5 inline-block">
                                Perlu perhatian segera
                            </span>
                        </div>
                        <div className="order-2 lg:order-1 w-12 h-12 rounded-xl sm:rounded-2xl bg-[#F59E0B] flex items-center justify-center text-white shadow-md sm:shadow-lg shadow-amber-100 shrink-0">
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 3: Transaksi Hari Ini */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100/70 sm:border-slate-50/80 shadow-sm flex items-center lg:flex-col lg:items-start justify-between lg:justify-start gap-4">
                        <div className="order-1 lg:order-2">
                            <p className="text-xs font-medium text-slate-400">
                                Transaksi Hari Ini
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5 sm:mt-1">
                                87
                            </h3>
                            <span className="text-[11px] text-blue-500 font-medium mt-0.5 inline-block">
                                42 masuk • 45 keluar
                            </span>
                        </div>
                        <div className="order-2 lg:order-1 w-12 h-12 rounded-xl sm:rounded-2xl bg-[#10B981] flex items-center justify-center text-white shadow-md sm:shadow-lg shadow-emerald-100 shrink-0">
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                    </div>

                    {/* Card 4: Total Nilai Stok */}
                    {/* Di layar desktop tampil, tapi di mobile mockup disembunyikan? Jika ingin disembunyikan di mobile, tambahkan `hidden sm:flex` */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100/70 sm:border-slate-50/80 shadow-sm flex items-center lg:flex-col lg:items-start justify-between lg:justify-start gap-4">
                        <div className="order-1 lg:order-2">
                            <p className="text-xs font-medium text-slate-400">
                                Total Nilai Stok
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5 sm:mt-1">
                                Rp 125.4M
                            </h3>
                            <span className="text-[11px] text-purple-500 font-medium mt-0.5 inline-block">
                                +8.2% dari bulan lalu
                            </span>
                        </div>
                        <div className="order-2 lg:order-1 w-12 h-12 rounded-xl sm:rounded-2xl bg-[#8B5CF6] flex items-center justify-center text-white shadow-md sm:shadow-lg shadow-purple-100 shrink-0">
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* ================= 2. GRAPHICS ROW (HIDDEN ON MOBILE) ================= */}
                {/* Sesuai mockup figma kamu, bagian chart/grafik ini tidak ada di mobile view. Kita beri class `hidden sm:grid` */}
                <div className="hidden sm:grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
                    {/* Grafik 1: Tren Transaksi */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-50 shadow-sm flex flex-col justify-between">
                        <div className="mb-4">
                            <h4 className="text-sm font-bold text-slate-800">
                                Tren Transaksi
                            </h4>
                        </div>
                        <div className="relative w-full h-56 sm:h-64 border-b border-l border-slate-100 flex items-end justify-between pt-6 pl-2">
                            <div className="absolute inset-x-0 top-1/4 border-t border-slate-50/60 z-0"></div>
                            <div className="absolute inset-x-0 top-2/4 border-t border-slate-50/60 z-0"></div>
                            <div className="absolute inset-x-0 top-3/4 border-t border-slate-50/60 z-0"></div>

                            <svg
                                className="absolute inset-x-0 bottom-0 w-full h-44 sm:h-52 overflow-visible z-10"
                                preserveAspectRatio="none"
                                viewBox="0 0 600 200"
                            >
                                <defs>
                                    <linearGradient
                                        id="blueGrad"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#3B82F6"
                                            stopOpacity="0.15"
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#3B82F6"
                                            stopOpacity="0.0"
                                        />
                                    </linearGradient>
                                    <linearGradient
                                        id="greenGrad"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#10B981"
                                            stopOpacity="0.12"
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="#10B981"
                                            stopOpacity="0.0"
                                        />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M 0 110 Q 120 70 240 100 T 480 60 T 600 40 L 600 200 L 0 200 Z"
                                    fill="url(#blueGrad)"
                                />
                                <path
                                    d="M 0 110 Q 120 70 240 100 T 480 60 T 600 40"
                                    fill="none"
                                    stroke="#3B82F6"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M 0 160 Q 120 130 240 150 T 480 120 T 600 130 L 600 200 L 0 200 Z"
                                    fill="url(#greenGrad)"
                                />
                                <path
                                    d="M 0 160 Q 120 130 240 150 T 480 120 T 600 130"
                                    fill="none"
                                    stroke="#10B981"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                />
                            </svg>

                            {["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"].map(
                                (month, idx) => (
                                    <span
                                        key={idx}
                                        className="text-[10px] font-medium text-slate-400 w-10 sm:w-12 text-center transform translate-y-6 z-20"
                                    >
                                        {month}
                                    </span>
                                ),
                            )}
                        </div>
                        <div className="flex items-center justify-center gap-6 mt-10 text-xs font-medium text-slate-500">
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 bg-[#3B82F6] rounded-full"></div>{" "}
                                masuk
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 bg-[#10B981] rounded-full"></div>{" "}
                                keluar
                            </div>
                        </div>
                    </div>

                    {/* Grafik 2: Perbandingan Bulanan */}
                    <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-50 shadow-sm flex flex-col justify-between">
                        <div className="mb-4">
                            <h4 className="text-sm font-bold text-slate-800">
                                Perbandingan Bulanan
                            </h4>
                        </div>
                        <div className="flex items-end justify-between h-56 sm:h-64 px-1 sm:px-4 pt-6 border-b border-slate-100 relative">
                            {[
                                { name: "Jan", h1: "h-[50%]", h2: "h-[25%]" },
                                { name: "Feb", h1: "h-[65%]", h2: "h-[48%]" },
                                { name: "Mar", h1: "h-[55%]", h2: "h-[35%]" },
                                { name: "Apr", h1: "h-[80%]", h2: "h-[45%]" },
                                { name: "Mei", h1: "h-[42%]", h2: "h-[30%]" },
                                { name: "Jun", h1: "h-[88%]", h2: "h-[40%]" },
                            ].map((bar, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col items-center gap-2 h-full justify-end w-10 sm:w-14"
                                >
                                    <div className="flex gap-1 items-end h-full w-full justify-center">
                                        <div
                                            className={`w-2.5 sm:w-3.5 bg-[#3B82F6] rounded-t-md transition-all duration-500 ease-out ${bar.h1}`}
                                        ></div>
                                        <div
                                            className={`w-2.5 sm:w-3.5 bg-[#10B981] rounded-t-md transition-all duration-500 ease-out ${bar.h2}`}
                                        ></div>
                                    </div>
                                    <span className="text-[10px] text-slate-400 font-medium translate-y-1">
                                        {bar.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-center gap-6 mt-10 text-xs font-medium text-slate-500">
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 bg-[#3B82F6] rounded-full"></div>{" "}
                                masuk
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 bg-[#10B981] rounded-full"></div>{" "}
                                keluar
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= 3. AKTIVITAS TERBARU (TABEL RESPONSIVE) ================= */}
                <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100 sm:border-slate-50 shadow-sm w-full overflow-hidden">
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                        <div>
                            <h4 className="text-sm font-bold text-slate-800">
                                Recent Activity
                            </h4>
                            <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">
                                Log pergerakan inventaris dan sistem saat ini
                            </p>
                        </div>
                        <Link
                            href={route('transaksi')} // Ganti 'activity.index' dengan nama route log/aktivitas kamu
                            className="text-xs text-[#1A56DB] font-semibold hover:underline"
                        >
                            Lihat Semua &rarr;
                        </Link>
                    </div>

                    {/* Tampilan Desktop & Tablet (Akan tersembunyi di ukuran mobile) */}
                    <div className="hidden sm:block overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    <th className="pb-3 font-semibold">
                                        Aktivitas
                                    </th>
                                    <th className="pb-3 font-semibold">Item</th>
                                    <th className="pb-3 font-semibold text-center">
                                        Jumlah
                                    </th>
                                    <th className="pb-3 font-semibold text-right">
                                        Waktu
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-sm text-slate-600">
                                {recentActivities.map((activity) => (
                                    <tr
                                        key={activity.id}
                                        className="hover:bg-slate-50/50 transition-colors"
                                    >
                                        <td className="py-4 flex items-center gap-3">
                                            {activity.type === "in" && (
                                                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                                    <ArrowDownRight size={16} />
                                                </div>
                                            )}
                                            {activity.type === "out" && (
                                                <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                                                    <ArrowUpRight size={16} />
                                                </div>
                                            )}
                                            {activity.type === "alert" && (
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                                    <AlertCircle size={16} />
                                                </div>
                                            )}
                                            <span className="font-semibold text-slate-700">
                                                {activity.title}
                                            </span>
                                        </td>
                                        <td className="py-4 text-slate-500 font-medium">
                                            {activity.item}
                                        </td>
                                        <td className="py-4 text-center font-bold text-slate-700">
                                            {activity.qty}
                                        </td>
                                        <td className="py-4 text-right text-xs text-slate-400">
                                            {activity.time}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Tampilan Khusus Mobile List (Sesuai Mockup Figma Kamu) */}
                    <div className="block sm:hidden divide-y divide-slate-100">
                        {recentActivities.map((activity) => (
                            <div
                                key={activity.id}
                                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                            >
                                <div className="flex items-center gap-3">
                                    {activity.type === "in" && (
                                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                            <ArrowDownRight size={16} />
                                        </div>
                                    )}
                                    {activity.type === "out" && (
                                        <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                                            <ArrowUpRight size={16} />
                                        </div>
                                    )}
                                    {activity.type === "alert" && (
                                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                            <AlertCircle size={16} />
                                        </div>
                                    )}
                                    <div>
                                        <p className="text-xs font-bold text-slate-800">
                                            {activity.title}
                                        </p>
                                        <p className="text-[11px] text-slate-400 mt-0.5">
                                            {activity.item}
                                        </p>
                                        <p className="text-[10px] text-slate-400">
                                            {activity.time}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2 py-1 rounded-md">
                                        {activity.qty}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
