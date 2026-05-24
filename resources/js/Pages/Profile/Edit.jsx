import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import DeleteUserForm from "./Partials/DeleteUserForm";
import {
    User,
    Mail,
    Calendar,
    ShieldCheck,
    History,
    ArrowUpRight,
} from "lucide-react";

export default function Edit({ mustVerifyEmail, status }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    // Simulasi data log aktivitas spesifik user yang sedang login
    // Di masa depan, data ini bisa kamu oper secara dinamis dari ProfileController
    const userActivities = [
        {
            id: 1,
            action: "Input Barang Masuk",
            target: "Laptop Dell Inspiron 15",
            time: "2 jam lalu",
            type: "in",
        },
        {
            id: 2,
            action: "Mengeluarkan Barang",
            target: "Office Chair Ergonomic",
            time: "3 jam lalu",
            type: "out",
        },
        {
            id: 3,
            action: "Pembaruan Stok",
            target: "Wireless Mouse Logitech",
            time: "5 jam lalu",
            type: "update",
        },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Profil Saya" />

            {/* Grid Wrapper */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* ====================================================
                    KOLOM KIRI: CARD BIO & RINGKASAN AKTIVITAS PENGGUNA
                   ==================================================== */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Card Ringkasan Utama Bio */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center relative overflow-hidden">
                        {/* Dekorasi Aksen Latar Belakang */}
                        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

                        {/* Foto Profil / Inisial Huruf */}
                        <div className="relative pt-8 flex justify-center">
                            <div className="w-24 h-24 bg-white p-1.5 rounded-2xl shadow-md">
                                <div className="w-full h-full bg-blue-600 rounded-xl flex items-center justify-center text-white text-3xl font-bold uppercase">
                                    {user?.name ? user.name.charAt(0) : "A"}
                                </div>
                            </div>
                        </div>

                        {/* Nama & Email */}
                        <div className="mt-4">
                            <h3 className="text-lg font-bold text-gray-800">
                                {user?.name || "Admin"}
                            </h3>
                            <p className="text-xs text-gray-400 mt-0.5">
                                {user?.email || "admin@warehouse.com"}
                            </p>
                        </div>

                        {/* Badge Posisi / Jabatan */}
                        <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                            <ShieldCheck size={14} />
                            Informatics Engineer / Admin
                        </div>

                        <hr className="my-5 border-gray-50" />

                        {/* Metadata Tambahan */}
                        <div className="space-y-3 text-left text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                                <Mail size={16} className="text-gray-400" />
                                <span className="truncate">{user?.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Calendar size={16} className="text-gray-400" />
                                <span>Terdaftar: 23 Mei 2026</span>
                            </div>
                        </div>
                    </div>

                    {/* Card Log Aktivitas Terakhir Spesifik User Ini */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                                <History size={16} className="text-blue-600" />
                                Tindakan Terakhir Anda
                            </h4>
                            <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-md">
                                Aktif
                            </span>
                        </div>

                        <div className="space-y-3.5">
                            {userActivities.map((act) => (
                                <div
                                    key={act.id}
                                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors group"
                                >
                                    <div
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                                            act.type === "in"
                                                ? "bg-green-50 text-green-600"
                                                : act.type === "out"
                                                  ? "bg-rose-50 text-rose-600"
                                                  : "bg-amber-50 text-amber-600"
                                        }`}
                                    >
                                        {act.type.toUpperCase()}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold text-gray-700 group-hover:text-blue-600 transition-colors truncate">
                                            {act.action}
                                        </p>
                                        <p className="text-[11px] text-gray-400 truncate">
                                            {act.target}
                                        </p>
                                    </div>
                                    <span className="text-[10px] text-gray-400 shrink-0 pt-0.5">
                                        {act.time}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ====================================================
                    KOLOM KANAN: FORM MODIFIKASI DATA (PROFILE & PASSWORD)
                   ==================================================== */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Form Update Informasi Profil */}
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                    />

                    {/* Form Ubah Kata Sandi */}
                    <UpdatePasswordForm />

                    {/* Zona Bahaya / Hapus Akun */}
                    <DeleteUserForm />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
