import { useState, useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { Package, Mail, Lock, AlertCircle, Eye, EyeOff } from "lucide-react";

export default function Login({ status, canResetPassword }) {
    // Menggunakan useForm bawaan Inertia untuk handle form ke Laravel
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [localError, setLocalError] = useState("");

    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLocalError("");

        if (!data.email || !data.password) {
            setLocalError("Please fill in all fields");
            return;
        }

        // Mengirim data login langsung ke route milik Laravel Breeze
        post(route("login"));
    };

    // Fungsi isi otomatis akun demo bawaan desain kamu
    const fillDemoCredentials = (type) => {
        if (type === "admin") {
            setData({
                ...data,
                email: "admin@warehouse.com",
                password: "admin123",
            });
        } else {
            setData({
                ...data,
                email: "user@warehouse.com",
                password: "user123",
            });
        }
        setLocalError("");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#4E73DF] to-[#2C3E50] flex flex-col items-center justify-center px-6 py-12 font-['Poppins',sans-serif]">
            <Head title="Log in - Warehouse Management" />

            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-3xl w-fit mx-auto mb-4">
                        <Package size={48} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Welcome Back
                    </h1>
                    <p className="text-white text-opacity-80">
                        Sign in to your warehouse account
                    </p>
                </div>

                {/* Login Form */}
                <div className="bg-white rounded-3xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Error Message (Gabungan validasi lokal & backend Laravel) */}
                        {(localError || errors.email || errors.password) && (
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
                                <AlertCircle
                                    className="text-red-600 flex-shrink-0 mt-0.5"
                                    size={20}
                                />
                                <p className="text-red-700 text-sm">
                                    {localError ||
                                        errors.email ||
                                        errors.password}
                                </p>
                            </div>
                        )}

                        {/* Email Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4E73DF] focus:border-transparent"
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4E73DF] focus:border-transparent"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData("remember", e.target.checked)
                                    }
                                    className="w-4 h-4 rounded border-gray-300 text-[#4E73DF] focus:ring-[#4E73DF]"
                                />
                                <span className="text-sm text-gray-600">
                                    Remember me
                                </span>
                            </label>
                            {canResetPassword && (
                                <Link
                                    href={route("password.request")}
                                    className="text-sm text-[#4E73DF] font-medium hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full px-6 py-4 bg-[#4E73DF] text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-3 border-white border-t-transparent"></div>
                                    Signing in...
                                </span>
                            ) : (
                                "Sign In"
                            )}
                        </button>
                    </form>

                    {/* Demo Credentials */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-sm text-gray-600 text-center mb-3">
                            Try demo accounts:
                        </p>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials("admin")}
                                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 active:scale-95 transition-all"
                            >
                                Admin Demo
                            </button>
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials("user")}
                                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 active:scale-95 transition-all"
                            >
                                Staff Demo
                            </button>
                        </div>
                    </div>
                </div>

                {/* Back to Landing */}
                <div className="text-center mt-6">
                    <Link
                        href="/"
                        className="text-white text-opacity-80 hover:text-opacity-100 text-sm"
                    >
                        ← Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
}
