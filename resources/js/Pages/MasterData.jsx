import { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Search, Plus, Filter, Edit2, Trash2, X } from "lucide-react";

export default function MasterData({ auth }) {
    // 1. Ubah products menjadi dynamic state agar bisa dimanipulasi
    const [products, setProducts] = useState([
        {
            id: 1,
            name: "Laptop ASUS ROG Strix",
            sku: "BRG-001",
            category: "Elektronik",
            price: "Rp 18.500.000",
            stock: 12,
            stockStatus: "warning",
        },
        {
            id: 2,
            name: "Mouse Logitech G102",
            sku: "BRG-002",
            category: "Aksesoris",
            price: "Rp 250.000",
            stock: 45,
            stockStatus: "safe",
        },
        {
            id: 3,
            name: "Keyboard Mechanical Gateron",
            sku: "BRG-003",
            category: "Aksesoris",
            price: "Rp 750.000",
            stock: 5,
            stockStatus: "danger",
        },
    ]);

    // State untuk Search Bar
    const [searchQuery, setSearchQuery] = useState("");

    // State Pengendali Modal CRUD
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("add"); // opsi: 'add', 'edit', 'delete'
    const [selectedProduct, setSelectedProduct] = useState(null);

    // State Form Input
    const [formData, setFormData] = useState({
        name: "",
        sku: "",
        category: "Elektronik",
        price: "",
        stock: "",
    });

    // Helper: Otomatisasi penentuan badge status berdasarkan jumlah stok
    const determineStockStatus = (stockNum) => {
        if (stockNum <= 5) return "danger";
        if (stockNum <= 15) return "warning";
        return "safe";
    };

    // Helper: Format angka input biasa menjadi representasi Rupiah formal
    const formatRupiah = (value) => {
        const numberString = value.replace(/[^,\d]/g, "").toString();
        const split = numberString.split(",");
        const sisa = split[0].length % 3;
        let rupiah = split[0].substr(0, sisa);
        const ribuan = split[0].substr(sisa).match(/\d{3}/gi);

        if (ribuan) {
            const separator = sisa ? "." : "";
            rupiah += separator + ribuan.join(".");
        }
        return rupiah ? "Rp " + rupiah : "";
    };

    // Handler: Membuka Modal sesuai Aksi (Tambah, Edit, Hapus)
    const openModal = (mode, product = null) => {
        setModalMode(mode);
        setSelectedProduct(product);

        if (mode === "edit" && product) {
            setFormData({
                name: product.name,
                sku: product.sku,
                category: product.category,
                price: product.price,
                stock: product.stock.toString(),
            });
        } else {
            // Reset form jika modenya 'add'
            setFormData({
                name: "",
                sku: `BRG-00${products.length + 1}`, // Auto generate SKU sederhana
                category: "Elektronik",
                price: "",
                stock: "",
            });
        }
        setIsModalOpen(true);
    };

    // Handler: Eksekusi Submit Form (Simulasi Frontend)
    const handleSubmit = (e) => {
        e.preventDefault();

        if (modalMode === "add") {
            const newProduct = {
                id: Date.now(), // Unique ID sementara
                name: formData.name,
                sku: formData.sku,
                category: formData.category,
                price: formData.price.startsWith("Rp")
                    ? formData.price
                    : `Rp ${formData.price}`,
                stock: parseInt(formData.stock) || 0,
                stockStatus: determineStockStatus(
                    parseInt(formData.stock) || 0,
                ),
            };
            setProducts([...products, newProduct]);
        } else if (modalMode === "edit") {
            setProducts(
                products.map((p) =>
                    p.id === selectedProduct.id
                        ? {
                              ...p,
                              name: formData.name,
                              sku: formData.sku,
                              category: formData.category,
                              price: formData.price.startsWith("Rp")
                                  ? formData.price
                                  : `Rp ${formData.price}`,
                              stock: parseInt(formData.stock) || 0,
                              stockStatus: determineStockStatus(
                                  parseInt(formData.stock) || 0,
                              ),
                          }
                        : p,
                ),
            );
        }

        setIsModalOpen(false);
    };

    // Handler: Eksekusi Hapus Data (Simulasi Frontend)
    const handleDelete = () => {
        setProducts(products.filter((p) => p.id !== selectedProduct.id));
        setIsModalOpen(false);
    };

    // Filter produk secara realtime berdasarkan query pencarian di search bar
    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.sku.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Master Data" />

            {/* Mengganti font-['Poppins',sans-serif] menjadi font-sans agar seragam */}
            <div className="space-y-6 text-slate-600 font-sans">
                {/* ================= BARIS FILTER & TOMBOL TAMBAH ================= */}
                <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-50/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Input Search & Filter */}
                    <div className="flex items-center gap-3 w-full sm:w-auto flex-1 max-w-md">
                        <div className="relative w-full">
                            <Search
                                className="absolute left-3 top-3 text-slate-400"
                                size={18}
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama barang atau kode..."
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-transparent rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:outline-none transition-all placeholder:text-slate-400 text-slate-700"
                            />
                        </div>
                        <button className="p-2.5 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-100 transition-colors border border-transparent shrink-0">
                            <Filter size={18} />
                        </button>
                    </div>

                    {/* Tombol Tambah Barang */}
                    <button
                        onClick={() => openModal("add")}
                        className="w-full sm:w-auto bg-[#3B82F6] hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-md shadow-blue-100 flex items-center justify-center gap-2 transition-all"
                    >
                        <Plus size={18} />
                        <span>Tambah Barang</span>
                    </button>
                </div>

                {/* ================= TABEL DATA PRODUK ================= */}
                <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-50 shadow-sm w-full overflow-hidden">
                    {/* Tampilan Table Desktop & Tablet */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    <th className="pb-3 font-semibold">
                                        Produk
                                    </th>
                                    <th className="pb-3 font-semibold">SKU</th>
                                    <th className="pb-3 font-semibold">
                                        Kategori
                                    </th>
                                    <th className="pb-3 font-semibold">
                                        Harga
                                    </th>
                                    <th className="pb-3 font-semibold text-center">
                                        Stok
                                    </th>
                                    <th className="pb-3 font-semibold text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-sm text-slate-600">
                                {filteredProducts.length > 0 ? (
                                    filteredProducts.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="hover:bg-slate-50/50 transition-colors group"
                                        >
                                            <td className="py-4 font-bold text-slate-800 max-w-[250px] truncate">
                                                {product.name}
                                            </td>
                                            <td className="py-4 text-slate-400 font-mono text-xs tracking-wider">
                                                {product.sku}
                                            </td>
                                            <td className="py-4">
                                                <span className="bg-slate-50 text-slate-500 text-xs px-2.5 py-1 rounded-md font-medium border border-slate-100/50">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="py-4 font-bold text-slate-700">
                                                {product.price}
                                            </td>
                                            <td className="py-4 text-center">
                                                <span
                                                    className={`inline-block min-w-[32px] text-center font-bold text-xs px-2 py-0.5 rounded-md ${
                                                        product.stockStatus ===
                                                        "danger"
                                                            ? "bg-rose-50 text-rose-500"
                                                            : product.stockStatus ===
                                                                "warning"
                                                              ? "bg-amber-50 text-amber-500"
                                                              : "bg-emerald-50 text-emerald-500"
                                                    }`}
                                                >
                                                    {product.stock}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <button
                                                        onClick={() =>
                                                            openModal(
                                                                "edit",
                                                                product,
                                                            )
                                                        }
                                                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                        title="Edit"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            openModal(
                                                                "delete",
                                                                product,
                                                            )
                                                        }
                                                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                                        title="Hapus"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-8 text-slate-400 text-xs"
                                        >
                                            Barang tidak ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Tampilan List Khusus Mobile */}
                    <div className="block md:hidden divide-y divide-slate-100">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0"
                                    Dino
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <h5 className="font-bold text-slate-800 text-sm">
                                                {product.name}
                                            </h5>
                                            <p className="text-xs text-slate-400 font-mono mt-0.5">
                                                {product.sku} •{" "}
                                                {product.category}
                                            </p>
                                        </div>
                                        <span
                                            className={`font-bold text-xs px-2 py-0.5 rounded-md shrink-0 ${
                                                product.stockStatus === "danger"
                                                    ? "bg-rose-50 text-rose-500"
                                                    : product.stockStatus ===
                                                        "warning"
                                                      ? "bg-amber-50 text-amber-500"
                                                      : "bg-emerald-50 text-emerald-500"
                                            }`}
                                        >
                                            Stok: {product.stock}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between mt-1 pt-1 border-t border-dashed border-slate-50">
                                        <span className="text-sm font-bold text-slate-700">
                                            {product.price}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() =>
                                                    openModal("edit", product)
                                                }
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                            >
                                                <Edit2 size={15} />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    openModal("delete", product)
                                                }
                                                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center py-6 text-slate-400 text-xs">
                                Barang tidak ditemukan.
                            </p>
                        )}
                    </div>

                    {/* ================= PAGINATION FOOTER ================= */}
                    <div className="flex items-center justify-between border-t border-slate-50 mt-6 pt-4 text-xs text-slate-400">
                        <span>
                            Menampilkan halaman{" "}
                            <strong className="text-slate-600 font-semibold">
                                1
                            </strong>{" "}
                            dari{" "}
                            <strong className="text-slate-600 font-semibold">
                                1
                            </strong>
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                className="px-3 py-1.5 bg-slate-50 rounded-lg text-slate-400 font-medium cursor-not-allowed"
                                disabled
                            >
                                Sebelumnya
                            </button>
                            <button
                                className="px-3 py-1.5 bg-slate-50 rounded-lg text-slate-400 font-medium cursor-not-allowed"
                                disabled
                            >
                                Selanjutnya
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ====================================================
                COMPONENTS MODAL INTERAKTIF (TAMBAH / EDIT / HAPUS)
               ==================================================== */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
                    {/* Mengubah font-['Poppins'] menjadi font-sans agar seragam */}
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-xl border border-slate-100 overflow-hidden text-slate-700 font-sans">
                        {/* Header Modal */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                            <h3 className="font-bold text-slate-800 text-base">
                                {modalMode === "add" && "Tambah Barang Baru"}
                                {modalMode === "edit" &&
                                    "Ubah Informasi Barang"}
                                {modalMode === "delete" &&
                                    "Konfirmasi Hapus Barang"}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-50"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Konten Utama Form Kondisional */}
                        {modalMode === "delete" ? (
                            <div className="p-6 space-y-4">
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    Apakah Anda yakin ingin menghapus barang{" "}
                                    <strong className="text-slate-800 font-semibold">
                                        {selectedProduct?.name}
                                    </strong>
                                    ? Tindakan ini bersifat permanen di sistem
                                    simulasi ini.
                                </p>
                                <div className="flex items-center justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2 text-xs font-medium bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleDelete}
                                        className="px-4 py-2 text-xs font-medium bg-rose-500 text-white rounded-xl hover:bg-rose-600 shadow-md shadow-rose-100 transition-all"
                                    >
                                        Ya, Hapus
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="p-6 space-y-4"
                            >
                                {/* Input Nama */}
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                                        Nama Barang
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                name: e.target.value,
                                            })
                                        }
                                        placeholder="Contoh: Monitor ASUS 24 Inch"
                                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:outline-none transition-all text-slate-800"
                                    />
                                </div>

                                {/* Row SKU & Kategori */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                                            Kode SKU
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.sku}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    sku: e.target.value,
                                                })
                                            }
                                            className="w-full px-4 py-2 bg-slate-100 border border-slate-200/40 rounded-xl text-sm font-mono focus:outline-none text-slate-500 cursor-not-allowed"
                                            readOnly
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                                            Kategori
                                        </label>
                                        <select
                                            value={formData.category}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    category: e.target.value,
                                                })
                                            }
                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:outline-none transition-all text-slate-800"
                                        >
                                            <option value="Elektronik">
                                                Elektronik
                                            </option>
                                            <option value="Aksesoris">
                                                Aksesoris
                                            </option>
                                            <option value="Mebel">Mebel</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Row Harga & Kuantitas Stok */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                                            Harga Jual
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.price}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    price: formatRupiah(
                                                        e.target.value,
                                                    ),
                                                })
                                            }
                                            placeholder="Rp 0"
                                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:outline-none transition-all text-slate-800 font-semibold text-blue-600"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                                            Jumlah Stok
                                        </label>
                                        <input
                                            type="number"
                                            required
                                            min="0"
                                            value={formData.stock}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    stock: e.target.value,
                                                })
                                            }
                                            placeholder="0"
                                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-sm focus:bg-white focus:border-blue-500 focus:outline-none transition-all text-slate-800"
                                        />
                                    </div>
                                </div>

                                {/* Tombol Aksi Form */}
                                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2 text-xs font-medium bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 text-xs font-medium bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-md shadow-blue-100 transition-all"
                                    >
                                        {modalMode === "add"
                                            ? "Simpan Barang"
                                            : "Simpan Perubahan"}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
