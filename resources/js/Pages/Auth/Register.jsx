import { useState, useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import {
    Package,
    User,
    Mail,
    Lock,
    AlertCircle,
    Eye,
    EyeOff,
} from "lucide-react";

export default function Register() {
    // Menggunakan useForm bawaan Inertia untuk handle register ke Laravel
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [localError, setLocalError] = useState("");

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLocalError("");

        // Validasi input kosong
        if (
            !data.name ||
            !data.email ||
            !data.password ||
            !data.password_confirmation
        ) {
            setLocalError("Please fill in all fields");
            return;
        }

        // Validasi kecocokan password
        if (data.password !== data.password_confirmation) {
            setLocalError("Passwords do not match");
            return;
        }

        // Kirim data register ke route backend Laravel Breeze
        post(route("register"));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#4E73DF] to-[#2C3E50] flex flex-col items-center justify-center px-6 py-12 font-['Poppins',sans-serif]">
            <Head title="Register - Warehouse Management" />

            <div className="w-full max-w-md">
                {/* Logo/Brand */}
                <div className="text-center mb-6">
                    <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-3xl w-fit mx-auto mb-4">
                        <Package size={48} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Create Account
                    </h1>
                    <p className="text-white text-opacity-80">
                        Get started with your warehouse account
                    </p>
                </div>

                {/* Register Form */}
                <div className="bg-white rounded-3xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Error Message */}
                        {(localError ||
                            errors.name ||
                            errors.email ||
                            errors.password) && (
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
                                <AlertCircle
                                    className="text-red-600 flex-shrink-0 mt-0.5"
                                    size={20}
                                />
                                <p className="text-red-700 text-sm">
                                    {localError ||
                                        errors.name ||
                                        errors.email ||
                                        errors.password}
                                </p>
                            </div>
                        )}

                        {/* Name Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <div className="relative">
                                <User
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4E73DF] focus:border-transparent"
                                    placeholder="Enter your full name"
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                                    placeholder="Create a password"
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

                        {/* Confirm Password Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            "password_confirmation",
                                            e.target.value,
                                        )
                                    }
                                    className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4E73DF] focus:border-transparent"
                                    placeholder="Repeat your password"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword,
                                        )
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full px-6 py-4 bg-[#4E73DF] text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed pt-4"
                        >
                            {processing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="inline-block animate-spin rounded-full h-5 w-5 border-3 border-white border-t-transparent"></div>
                                    Registering...
                                </span>
                            ) : (
                                "Register"
                            )}
                        </button>
                    </form>

                    {/* Link to Login */}
                    <div className="mt-5 text-center text-sm text-gray-600">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-[#4E73DF] font-semibold hover:underline"
                        >
                            Sign In
                        </Link>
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
