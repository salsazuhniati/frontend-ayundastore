import { Link, Head } from "@inertiajs/react";
import {
    Package,
    BarChart3,
    TrendingUp,
    Shield,
    Zap,
    Users,
} from "lucide-react";

export default function Welcome({ auth }) {
    const features = [
        {
            icon: Package,
            title: "Master Data Management",
            description:
                "Organize and track all your inventory items with ease",
        },
        {
            icon: BarChart3,
            title: "Real-time Analytics",
            description:
                "Monitor warehouse performance with comprehensive reports",
        },
        {
            icon: TrendingUp,
            title: "Transaction Tracking",
            description: "Record and monitor all stock movements efficiently",
        },
        {
            icon: Shield,
            title: "Secure & Reliable",
            description: "Enterprise-grade security for your warehouse data",
        },
        {
            icon: Zap,
            title: "Fast & Responsive",
            description: "Lightning-fast performance on all devices",
        },
        {
            icon: Users,
            title: "Team Collaboration",
            description: "Work together seamlessly with your warehouse team",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#4E73DF] to-[#2C3E50] flex flex-col font-['Poppins',sans-serif]">
            <Head title="Warehouse Management - Ayunda Store" />

            {/* Hero Section */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
                <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-3xl mb-6">
                    <Package size={64} className="text-white" />
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Warehouse Management{" "}
                    <span className="text-blue-300">Ayunda Store</span>
                </h1>

                <p className="text-lg text-white text-opacity-90 mb-8 max-w-2xl">
                    Kelola stok barang, pantau pergerakan gudang, dan optimalkan
                    operasional Ayunda Store dalam satu platform terintegrasi.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                    {/* Tombol Get Started diarahkan ke Register atau Dashboard jika sudah login */}
                    <Link
                        href={
                            auth.user ? route("dashboard") : route("register")
                        }
                        className="flex-1 text-center px-8 py-4 bg-white text-[#4E73DF] rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all"
                    >
                        Get Started
                    </Link>

                    {/* Tombol Sign In diarahkan ke Login atau Dashboard jika sudah login */}
                    <Link
                        href={auth.user ? route("dashboard") : route("login")}
                        className="flex-1 text-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-2xl font-bold text-lg hover:bg-white hover:bg-opacity-10 active:scale-95 transition-all"
                    >
                        {auth.user ? "Dashboard" : "Sign In"}
                    </Link>
                </div>

                {/* Demo Credentials Info */}
                <div className="mt-8 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4 max-w-md">
                    <p className="text-white text-sm font-medium mb-2">
                        Demo Credentials:
                    </p>
                    <p className="text-white text-opacity-80 text-xs">
                        Admin: admin@warehouse.com / admin123
                        <br />
                        Staff: staff@warehouse.com / staff12345
                    </p>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-white py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-[#2C3E50] text-center mb-12">
                        Powerful Features for Modern Warehouses
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                            >
                                <div className="bg-[#4E73DF] bg-opacity-10 p-3 rounded-2xl w-fit mb-4">
                                    <feature.icon
                                        className="text-[#4E73DF]"
                                        size={32}
                                    />
                                </div>
                                <h3 className="text-lg font-bold text-[#2C3E50] mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-[#2C3E50] py-8 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <p className="text-white text-opacity-60 text-sm">
                        © {new Date().getFullYear()} Ayunda Store Warehouse
                        Management System. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
