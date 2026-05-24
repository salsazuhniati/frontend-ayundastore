import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import { User, Lock, Bell, ShieldAlert, Save, CheckCircle } from "lucide-react";

export default function Pengaturan() {
    // Mengambil data user yang sedang login secara aman via Inertia
    const { auth } = usePage().props;
    const user = auth?.user;

    // State untuk Form Profil
    const [profileData, setProfileData] = useState({
        name: user?.name || "Admin Warehouse",
        email: user?.email || "admin@warehouse.com",
        phone: "081234567890", // Contoh data tambahan
    });

    // State untuk Form Keamanan
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    // State untuk Notifikasi Berhasil
    const [showStatus, setShowStatus] = useState(false);

    const handleSaveProfile = (e) => {
        e.preventDefault();
        setShowStatus(true);
        setTimeout(() => setShowStatus(false), 3000);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Pengaturan Sistem" />

            <div className="max-w-4xl space-y-6">
                {/* Alert Notifikasi Berhasil (Toast) */}
                {showStatus && (
                    <div className="fixed top-24 right-8 bg-emerald-50 border border-emerald-200 text-emerald-600 px-5 py-3 rounded-xl flex items-center gap-3 shadow-md transition-all animate-bounce z-50">
                        <CheckCircle size={18} />
                        <span className="text-sm font-medium">
                            Pengaturan berhasil diperbarui!
                        </span>
                    </div>
                )}

                {/* ================= CARD 1: PROFIL PENGGUNA ================= */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                            <User size={18} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-gray-800">
                                Profil Akun
                            </h3>
                            <p className="text-xs text-gray-400">
                                Kelola informasi data diri dan kontak akun Admin
                                Anda
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSaveProfile}
                        className="p-6 space-y-4"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    value={profileData.name}
                                    onChange={(e) =>
                                        setProfileData({
                                            ...profileData,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm font-medium text-gray-700 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500">
                                    Nomor Telepon
                                </label>
                                <input
                                    type="text"
                                    value={profileData.phone}
                                    onChange={(e) =>
                                        setProfileData({
                                            ...profileData,
                                            phone: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm font-medium text-gray-700 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-500">
                                Alamat Email
                            </label>
                            <input
                                type="email"
                                value={profileData.email}
                                onChange={(e) =>
                                    setProfileData({
                                        ...profileData,
                                        email: e.target.value,
                                    })
                                }
                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm font-medium text-gray-700 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                            />
                        </div>

                        <div className="flex justify-end pt-2">
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl transition-colors cursor-pointer shadow-sm shadow-blue-100"
                            >
                                <Save size={16} />
                                <span>Simpan Perubahan</span>
                            </button>
                        </div>
                    </form>
                </div>

                {/* ================= CARD 2: KEAMANAN / PASSWORD ================= */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50 flex items-center gap-3">
                        <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                            <Lock size={18} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-gray-800">
                                Keamanan Akun
                            </h3>
                            <p className="text-xs text-gray-400">
                                Perbarui kata sandi Anda secara berkala demi
                                keamanan data
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSaveProfile}
                        className="p-6 space-y-4"
                    >
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-500">
                                Kata Sandi Saat Ini
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={passwordData.currentPassword}
                                onChange={(e) =>
                                    setPasswordData({
                                        ...passwordData,
                                        currentPassword: e.target.value,
                                    })
                                }
                                className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm text-gray-700 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500">
                                    Kata Sandi Baru
                                </label>
                                <input
                                    type="password"
                                    placeholder="Minimal 8 karakter"
                                    value={passwordData.newPassword}
                                    onChange={(e) =>
                                        setPasswordData({
                                            ...passwordData,
                                            newPassword: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm text-gray-700 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-500">
                                    Konfirmasi Kata Sandi Baru
                                </label>
                                <input
                                    type="password"
                                    placeholder="Ulangi kata sandi baru"
                                    value={passwordData.confirmPassword}
                                    onChange={(e) =>
                                        setPasswordData({
                                            ...passwordData,
                                            confirmPassword: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm text-gray-700 focus:bg-white focus:border-blue-500 focus:outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end pt-2">
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl transition-colors cursor-pointer shadow-sm shadow-blue-100"
                            >
                                <Save size={16} />
                                <span>Perbarui Password</span>
                            </button>
                        </div>
                    </form>
                </div>

                {/* ================= CARD 3: HAPUS AKUN (ZONA BAHAYA) ================= */}
                <div className="bg-white rounded-2xl border border-red-100 shadow-sm overflow-hidden">
                    <div className="p-6 bg-red-50/40 border-b border-red-50 flex items-center gap-3">
                        <div className="p-2 bg-rose-100 text-rose-600 rounded-xl">
                            <ShieldAlert size={18} />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-rose-800">
                                Zona Bahaya
                            </h3>
                            <p className="text-xs text-rose-600/70">
                                Tindakan berbahaya yang bersifat permanen pada
                                sistem
                            </p>
                        </div>
                    </div>
                    <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-gray-800">
                                Deaktivasi Akun Admin
                            </p>
                            <p className="text-xs text-gray-400 max-w-md">
                                Setelah dinonaktifkan, akun ini tidak akan bisa
                                mengakses panel inventaris lagi kecuali
                                diaktifkan ulang oleh superadmin.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => alert("Simulasi Penonaktifan Akun!")}
                            className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-sm rounded-xl transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
                        >
                            Nonaktifkan Akun
                        </button>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
