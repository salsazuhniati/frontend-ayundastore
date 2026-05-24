import { useState, useEffect } from "react";
import {
    ArrowDownCircle,
    ArrowUpCircle,
    Calendar,
    RefreshCw,
    Plus,
    Search,
    X,
} from "lucide-react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

// Data dummy untuk transaksi awal
const DUMMY_TRANSACTIONS = [
    {
        id: 1,
        type: "in",
        product_name: "Laptop ASUS ROG Strix",
        reference_number: "TRX-001",
        quantity: 10,
        created_at: new Date().toISOString(),
        notes: "Restock bulanan",
    },
    {
        id: 2,
        type: "out",
        product_name: "Mouse Logitech G102",
        reference_number: "TRX-002",
        quantity: 5,
        created_at: new Date().toISOString(),
        notes: "Order customer A",
    },
    {
        id: 3,
        type: "in",
        product_name: "Keyboard Mechanical",
        reference_number: "TRX-003",
        quantity: 15,
        created_at: new Date().toISOString(),
        notes: "Supplier baru",
    },
    {
        id: 4,
        type: "out",
        product_name: "Monitor 27 Inch",
        reference_number: "TRX-004",
        quantity: 3,
        created_at: new Date().toISOString(),
        notes: "Order customer B",
    },
    {
        id: 5,
        type: "in",
        product_name: "Webcam HD",
        reference_number: "TRX-005",
        quantity: 20,
        created_at: new Date().toISOString(),
        notes: "Restock",
    },
];

export default function Transaksi({ auth }) {
    const [transactions, setTransactions] = useState(DUMMY_TRANSACTIONS);
    const [loading, setLoading] = useState(false);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // State untuk form input transaksi baru
    const [formData, setFormData] = useState({
        type: "in",
        product_name: "",
        quantity: "",
        notes: "",
    });

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Filter transaksi berdasarkan kategori DAN query pencarian
    const filteredTransactions = transactions.filter((transaction) => {
        const matchesFilter = filter === "all" || transaction.type === filter;
        const matchesSearch =
            transaction.product_name
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            transaction.reference_number
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            (transaction.notes &&
                transaction.notes
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()));

        return matchesFilter && matchesSearch;
    });

    const formatDate = (dateString) => {
        if (!dateString) return "-";
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (dateString) => {
        if (!dateString) return "-";
        const date = new Date(dateString);
        return date.toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const refreshData = () => {
        setLoading(true);
        setTimeout(() => {
            setTransactions(DUMMY_TRANSACTIONS);
            setSearchQuery("");
            setFilter("all");
            setLoading(false);
        }, 500);
    };

    // Fungsi menangani submit form tambah data
    const handleAddTransaction = (e) => {
        e.preventDefault();

        if (!formData.product_name || !formData.quantity) {
            alert("Nama Produk dan Jumlah wajib diisi!");
            return;
        }

        const newTransaction = {
            id: transactions.length + 1,
            type: formData.type,
            product_name: formData.product_name,
            reference_number: `TRX-00${transactions.length + 1}`,
            quantity: parseInt(formData.quantity),
            created_at: new Date().toISOString(),
            notes: formData.notes,
        };

        // Masukkan data baru ke paling atas daftar state
        setTransactions([newTransaction, ...transactions]);

        // Reset form & tutup modal
        setFormData({ type: "in", product_name: "", quantity: "", notes: "" });
        setShowAddModal(false);
    };

    return (
        <AuthenticatedLayout user={auth?.user}>
            <Head title="Transaksi" />

            <div className="p-4 sm:p-8 space-y-6">
                {/* Filter & Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 w-max">
                        <button
                            onClick={() => setFilter("all")}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                                filter === "all"
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "text-gray-500 hover:text-gray-800"
                            }`}
                        >
                            Semua
                        </button>
                        <button
                            onClick={() => setFilter("in")}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                                filter === "in"
                                    ? "bg-emerald-600 text-white shadow-sm"
                                    : "text-gray-500 hover:text-gray-800"
                            }`}
                        >
                            Masuk
                        </button>
                        <button
                            onClick={() => setFilter("out")}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                                filter === "out"
                                    ? "bg-rose-600 text-white shadow-sm"
                                    : "text-gray-500 hover:text-gray-800"
                            }`}
                        >
                            Keluar
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Cari transaksi..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 pr-4 py-2 w-full bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors shadow-sm"
                            />
                        </div>

                        <button
                            onClick={refreshData}
                            disabled={loading}
                            className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                        >
                            <RefreshCw
                                className={`text-gray-600 h-4 w-4 ${loading ? "animate-spin" : ""}`}
                            />
                        </button>

                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium text-sm shadow-sm"
                        >
                            <Plus size={18} />
                            Tambah Transaksi
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                {loading ? (
                    <div className="flex items-center justify-center py-32 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className="text-center">
                            <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-gray-100 border-t-blue-600"></div>
                            <p className="mt-4 text-sm text-gray-500">
                                Memuat data transaksi...
                            </p>
                        </div>
                    </div>
                ) : filteredTransactions.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-gray-100 p-24 text-center shadow-sm">
                        <p className="text-gray-400 text-sm">
                            Tidak ditemukan data transaksi yang cocok
                        </p>
                    </div>
                ) : isMobile ? (
                    /* Mobile Card View */
                    <div className="space-y-3">
                        {filteredTransactions.map((transaction) => (
                            <div
                                key={transaction.id}
                                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`p-1.5 rounded-lg ${transaction.type === "in" ? "bg-emerald-50" : "bg-rose-50"}`}
                                        >
                                            {transaction.type === "in" ? (
                                                <ArrowDownCircle
                                                    className="text-emerald-600"
                                                    size={18}
                                                />
                                            ) : (
                                                <ArrowUpCircle
                                                    className="text-rose-600"
                                                    size={18}
                                                />
                                            )}
                                        </div>
                                        <span
                                            className={`text-sm font-semibold ${transaction.type === "in" ? "text-emerald-700" : "text-rose-700"}`}
                                        >
                                            {transaction.type === "in"
                                                ? "Masuk"
                                                : "Keluar"}
                                        </span>
                                    </div>
                                    <span className="text-xs font-mono text-gray-400">
                                        {transaction.reference_number}
                                    </span>
                                </div>
                                <div className="mb-2">
                                    <p className="font-bold text-gray-800">
                                        {transaction.product_name}
                                    </p>
                                    <p className="text-lg font-bold mt-1">
                                        <span
                                            className={
                                                transaction.type === "in"
                                                    ? "text-emerald-600"
                                                    : "text-rose-600"
                                            }
                                        >
                                            {transaction.type === "in"
                                                ? "+"
                                                : "-"}
                                            {transaction.quantity}
                                        </span>
                                    </p>
                                </div>
                                <div className="flex items-center justify-between text-xs text-gray-400 mt-2 pt-2 border-t border-gray-100">
                                    <span>
                                        {formatDate(transaction.created_at)}
                                    </span>
                                    <span>
                                        {formatTime(transaction.created_at)}
                                    </span>
                                </div>
                                {transaction.notes && (
                                    <p className="text-xs text-gray-500 mt-2">
                                        {transaction.notes}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Desktop Table View */
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Tipe
                                        </th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Nama Produk
                                        </th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Nomor Referensi
                                        </th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Jumlah
                                        </th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Waktu & Tanggal
                                        </th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                            Catatan
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {filteredTransactions.map((transaction) => (
                                        <tr
                                            key={transaction.id}
                                            className="hover:bg-gray-50/70 transition-colors"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2.5">
                                                    <div
                                                        className={`p-1.5 rounded-lg ${transaction.type === "in" ? "bg-emerald-50" : "bg-rose-50"}`}
                                                    >
                                                        {transaction.type ===
                                                        "in" ? (
                                                            <ArrowDownCircle
                                                                className="text-emerald-600"
                                                                size={18}
                                                            />
                                                        ) : (
                                                            <ArrowUpCircle
                                                                className="text-rose-600"
                                                                size={18}
                                                            />
                                                        )}
                                                    </div>
                                                    <span
                                                        className={`text-sm font-semibold ${transaction.type === "in" ? "text-emerald-700" : "text-rose-700"}`}
                                                    >
                                                        {transaction.type ===
                                                        "in"
                                                            ? "Masuk"
                                                            : "Keluar"}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {transaction.product_name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">
                                                {transaction.reference_number}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`text-base font-bold ${transaction.type === "in" ? "text-emerald-600" : "text-rose-600"}`}
                                                >
                                                    {transaction.type === "in"
                                                        ? "+"
                                                        : "-"}
                                                    {transaction.quantity}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                <div className="flex flex-col gap-0.5">
                                                    <span className="font-medium text-gray-800">
                                                        {formatDate(
                                                            transaction.created_at,
                                                        )}
                                                    </span>
                                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                                        <Calendar size={12} />{" "}
                                                        {formatTime(
                                                            transaction.created_at,
                                                        )}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                                                {transaction.notes || "-"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal Tambah Transaksi */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-gray-100 overflow-hidden transform transition-all">
                        <div className="flex items-center justify-between p-5 border-b border-gray-100">
                            <h3 className="font-bold text-gray-800 text-lg">
                                Tambah Transaksi Baru
                            </h3>
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleAddTransaction}
                            className="p-5 space-y-4"
                        >
                            {/* Input Tipe Transaksi */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                    Tipe Transaksi
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFormData({
                                                ...formData,
                                                type: "in",
                                            })
                                        }
                                        className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                                            formData.type === "in"
                                                ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                                                : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >
                                        Barang Masuk
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFormData({
                                                ...formData,
                                                type: "out",
                                            })
                                        }
                                        className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                                            formData.type === "out"
                                                ? "bg-rose-50 border-rose-500 text-rose-700"
                                                : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >
                                        Barang Keluar
                                    </button>
                                </div>
                            </div>

                            {/* Input Nama Produk */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                                    Nama Produk
                                </label>
                                <input
                                    type="text"
                                    placeholder="Masukkan nama item/produk..."
                                    value={formData.product_name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            product_name: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                    required
                                />
                            </div>

                            {/* Input Jumlah Kuantitas */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                                    Jumlah (Qty)
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    placeholder="0"
                                    value={formData.quantity}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            quantity: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                    required
                                />
                            </div>

                            {/* Input Catatan */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                                    Catatan (Opsional)
                                </label>
                                <textarea
                                    rows="3"
                                    placeholder="Tambahkan keterangan transaksi di sini..."
                                    value={formData.notes}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            notes: e.target.value,
                                        })
                                    }
                                    className="w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                                />
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-medium text-sm rounded-xl hover:bg-gray-50 transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
                                >
                                    Simpan Transaksi
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
