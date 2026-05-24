import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import {
    FileSpreadsheet,
    FileText,
    TrendingUp,
    TrendingDown,
    Layers,
    Calendar,
} from "lucide-react";

// Library untuk Export Data (Sudah Diperbaiki)
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// Mock Data untuk Grafik Manual
const dataBulanan = [
    {
        bulan: "Jan",
        barangMasuk: 45,
        barangKeluar: 30,
        hMasuk: "h-[45%]",
        hKeluar: "h-[30%]",
    },
    {
        bulan: "Feb",
        barangMasuk: 50,
        barangKeluar: 38,
        hMasuk: "h-[50%]",
        hKeluar: "h-[38%]",
    },
    {
        bulan: "Mar",
        barangMasuk: 60,
        barangKeluar: 45,
        hMasuk: "h-[60%]",
        hKeluar: "h-[45%]",
    },
    {
        bulan: "Apr",
        barangMasuk: 55,
        barangKeluar: 50,
        hMasuk: "h-[55%]",
        hKeluar: "h-[50%]",
    },
    {
        bulan: "Mei",
        barangMasuk: 70,
        barangKeluar: 55,
        hMasuk: "h-[70%]",
        hKeluar: "h-[55%]",
    },
    {
        bulan: "Jun",
        barangMasuk: 65,
        barangKeluar: 48,
        hMasuk: "h-[65%]",
        hKeluar: "h-[48%]",
    },
];

// Mock Data Tabel Laporan Elektronik & IT Services
const dataLaporanElektronik = [
    {
        id: 1,
        kode: "EL-LP01",
        nama: "Laptop ASUS Core i5",
        kategori: "Laptop",
        masuk: 25,
        keluar: 18,
        sisa: 7,
        status: "Aman",
    },
    {
        id: 2,
        kode: "EL-MS02",
        nama: "Wireless Mouse Logitech",
        kategori: "Aksesoris",
        masuk: 120,
        keluar: 115,
        sisa: 5,
        status: "Hampir Habis",
    },
    {
        id: 3,
        kode: "EL-MN03",
        nama: "Monitor LED LG 24 Inch",
        kategori: "Monitor",
        masuk: 15,
        keluar: 12,
        sisa: 3,
        status: "Aman",
    },
    {
        id: 4,
        kode: "EL-WF04",
        nama: "Router Wi-Fi TP-Link",
        kategori: "Networking",
        masuk: 40,
        keluar: 15,
        sisa: 25,
        status: "Aman",
    },
    {
        id: 5,
        kode: "EL-KB05",
        nama: "Keyboard Mechanical RGB",
        kategori: "Aksesoris",
        masuk: 30,
        keluar: 29,
        sisa: 1,
        status: "Kritis",
    },
];

export default function Laporan() {
    const [filterBulan, setFilterBulan] = useState("Semua");

    // Kalkulasi Total Akumulasi Ringkasan
    const totalMasuk = dataLaporanElektronik.reduce(
        (sum, item) => sum + item.masuk,
        0,
    );
    const totalKeluar = dataLaporanElektronik.reduce(
        (sum, item) => sum + item.keluar,
        0,
    );
    const totalStok = dataLaporanElektronik.reduce(
        (sum, item) => sum + item.sisa,
        0,
    );

    // ================= FUNGSI EXPORT EXCEL =================
    const handleExportExcel = () => {
        const dataToExport = dataLaporanElektronik.map((item) => ({
            "Kode Barang": item.kode,
            "Nama Barang": item.nama,
            Kategori: item.kategori,
            "Barang Masuk": item.masuk,
            "Barang Keluar": item.keluar,
            "Sisa Stok": item.sisa,
            Status: item.status,
        }));

        const worksheet = XLSX.utils.json_to_sheet(dataToExport);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Laporan Stok");

        XLSX.writeFile(workbook, `Laporan_Stok_Elektronik_${filterBulan}.xlsx`);
    };

    // ================= FUNGSI EXPORT PDF =================
    const handleExportPDF = () => {
        const doc = new jsPDF();

        // Judul Laporan di dalam PDF
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.text("LAPORAN PERPUTARAN STOK BARANG ELEKTRONIK", 14, 15);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text(
            `Periode: ${filterBulan === "Semua" ? "Tahun Ini (2026)" : filterBulan}`,
            14,
            22,
        );

        // Header Tabel PDF
        const tableColumn = [
            "Kode",
            "Nama Barang",
            "Kategori",
            "Masuk",
            "Keluar",
            "Sisa Stok",
            "Status",
        ];

        // Isi Baris Tabel PDF
        const tableRows = dataLaporanElektronik.map((item) => [
            item.kode,
            item.nama,
            item.kategori,
            item.masuk,
            item.keluar,
            item.sisa,
            item.status,
        ]);

        // Menggunakan fungsi autoTable mandiri agar lolos dari error bundler Vite
        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 28,
            theme: "striped",
            headStyles: { fillColor: [37, 99, 235] }, // Warna Biru Tailwind
        });

        doc.save(`Laporan_Stok_Elektronik_${filterBulan}.pdf`);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Laporan" />

            <div className="space-y-6">
                {/* ================= BARIS FILTER & EXPORT ================= */}
                <div className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                            <Calendar size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 font-medium">
                                Periode Laporan
                            </p>
                            <select
                                value={filterBulan}
                                onChange={(e) => setFilterBulan(e.target.value)}
                                className="text-sm font-semibold text-gray-700 bg-transparent border-none p-0 pr-6 focus:ring-0 focus:outline-none cursor-pointer"
                            >
                                <option value="Semua">Tahun Ini (2026)</option>
                                <option value="Jan-Mar">
                                    Kuartal 1 (Jan - Mar)
                                </option>
                                <option value="Apr-Jun">
                                    Kuartal 2 (Apr - Jun)
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto">
                        <button
                            onClick={handleExportExcel}
                            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 font-medium text-sm rounded-xl transition-colors cursor-pointer"
                        >
                            <FileSpreadsheet size={16} />
                            <span>Excel</span>
                        </button>
                        <button
                            onClick={handleExportPDF}
                            className="flex items-center gap-2 px-4 py-2.5 bg-rose-50 text-rose-600 hover:bg-rose-100 font-medium text-sm rounded-xl transition-colors cursor-pointer"
                        >
                            <FileText size={16} />
                            <span>PDF</span>
                        </button>
                    </div>
                </div>

                {/* ================= KARTU RINGKASAN DATA ================= */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Total Masuk */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-400">
                                Total Barang Masuk
                            </p>
                            <p className="text-2xl font-bold text-gray-800">
                                {totalMasuk}{" "}
                                <span className="text-xs text-gray-400 font-normal">
                                    Pcs / Unit
                                </span>
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                            <TrendingUp size={24} />
                        </div>
                    </div>

                    {/* Total Keluar */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-400">
                                Total Barang Keluar
                            </p>
                            <p className="text-2xl font-bold text-gray-800">
                                {totalKeluar}{" "}
                                <span className="text-xs text-gray-400 font-normal">
                                    Pcs / Unit
                                </span>
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                            <TrendingDown size={24} />
                        </div>
                    </div>

                    {/* Sisa Stok Aktual */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-400">
                                Sisa Stok Aktual
                            </p>
                            <p className="text-2xl font-bold text-gray-800">
                                {totalStok}{" "}
                                <span className="text-xs text-gray-400 font-normal">
                                    Pcs / Unit
                                </span>
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                            <Layers size={24} />
                        </div>
                    </div>
                </div>

                {/* ================= GRAFIK ANALISIS DATA ================= */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-base font-bold text-gray-800">
                            Grafik Analitik Arus Logistik
                        </h3>
                        <div className="flex items-center gap-4 text-xs font-medium">
                            <div className="flex items-center gap-1.5">
                                <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
                                <span className="text-gray-500">
                                    Barang Masuk
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
                                <span className="text-gray-500">
                                    Barang Keluar
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="h-64 flex items-end gap-4 px-2 border-b border-gray-100 pb-2">
                        {dataBulanan.map((d, idx) => (
                            <div
                                key={idx}
                                className="flex-1 flex flex-col items-center h-full justify-end gap-2"
                            >
                                <div className="w-full flex justify-center items-end gap-1.5 h-48">
                                    <div
                                        className={`w-4 bg-blue-600 rounded-t-sm transition-all duration-500 ${d.hMasuk}`}
                                        title={`Masuk: ${d.barangMasuk}`}
                                    ></div>
                                    <div
                                        className={`w-4 bg-amber-500 rounded-t-sm transition-all duration-500 ${d.hKeluar}`}
                                        title={`Keluar: ${d.barangKeluar}`}
                                    ></div>
                                </div>
                                <span className="text-xs font-medium text-gray-400">
                                    {d.bulan}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ================= TABEL LAPORAN DETAIL ================= */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-50">
                        <h3 className="text-base font-bold text-gray-800">
                            Rincian Stok
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-b-gray-100">
                                    <th className="py-4 px-6">Kode</th>
                                    <th className="py-4 px-6">Nama Barang</th>
                                    <th className="py-4 px-6">Kategori</th>
                                    <th className="py-4 px-6 text-center">
                                        Masuk
                                    </th>
                                    <th className="py-4 px-6 text-center">
                                        Keluar
                                    </th>
                                    <th className="py-4 px-6 text-center">
                                        Sisa Stok
                                    </th>
                                    <th className="py-4 px-6 text-center">
                                        Status
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 text-sm text-gray-600">
                                {dataLaporanElektronik.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="hover:bg-gray-50/50 transition-colors"
                                    >
                                        <td className="py-4 px-6 font-mono font-medium text-gray-700">
                                            {item.kode}
                                        </td>
                                        <td className="py-4 px-6 font-medium text-gray-800">
                                            {item.nama}
                                        </td>
                                        <td className="py-4 px-6 text-gray-400">
                                            {item.kategori}
                                        </td>
                                        <td className="py-4 px-6 text-center text-blue-600 font-medium">
                                            {item.masuk}
                                        </td>
                                        <td className="py-4 px-6 text-center text-amber-600 font-medium">
                                            {item.keluar}
                                        </td>
                                        <td className="py-4 px-6 text-center font-semibold text-gray-800">
                                            {item.sisa}
                                        </td>
                                        <td className="py-4 px-6 text-center">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                                    item.status === "Aman"
                                                        ? "bg-emerald-50 text-emerald-600"
                                                        : item.status ===
                                                            "Hampir Habis"
                                                          ? "bg-amber-50 text-amber-600"
                                                          : "bg-rose-50 text-rose-600"
                                                }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
