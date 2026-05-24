import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Transition } from "@headlessui/react";
import { Link, useForm, usePage } from "@inertiajs/react";
import { User, Mail, CheckCircle } from "lucide-react";

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = "",
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route("profile.update"));
    };

    return (
        <section
            className={`${className} bg-white p-6 lg:p-8 rounded-2xl border border-gray-100 shadow-sm`}
        >
            <header className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <User size={22} />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        Informasi Profil
                    </h2>
                    <p className="mt-1 text-sm text-gray-400">
                        Perbarui informasi profil akun dan alamat email Anda
                        agar tetap valid.
                    </p>
                </div>
            </header>

            <form onSubmit={submit} className="space-y-6 max-w-xl">
                <div>
                    <InputLabel
                        htmlFor="name"
                        value="Nama Lengkap"
                        className="text-gray-700 font-medium mb-2"
                    />
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <User size={16} />
                        </span>
                        <TextInput
                            id="name"
                            className="block w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            required
                            isFocused
                            autoComplete="name"
                        />
                    </div>
                    <InputError
                        className="mt-2 text-xs"
                        message={errors.name}
                    />
                </div>

                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Alamat Email"
                        className="text-gray-700 font-medium mb-2"
                    />
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                            <Mail size={16} />
                        </span>
                        <TextInput
                            id="email"
                            type="email"
                            className="block w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none transition-all"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            required
                            autoComplete="username"
                        />
                    </div>
                    <InputError
                        className="mt-2 text-xs"
                        message={errors.email}
                    />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 text-sm text-amber-700">
                        Email Anda belum diverifikasi.
                        <Link
                            href={route("verification.send")}
                            method="post"
                            as="button"
                            className="ml-2 underline hover:text-amber-900 focus:outline-none"
                        >
                            Klik di sini untuk mengirim ulang email verifikasi.
                        </Link>
                        {status === "verification-link-sent" && (
                            <div className="mt-2 font-medium text-xs text-green-600">
                                Link verifikasi baru telah dikirim ke alamat
                                email Anda.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-2">
                    <PrimaryButton
                        disabled={processing}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-xl text-sm shadow-md shadow-blue-100 border-none normal-case tracking-normal transition-all"
                    >
                        Simpan Perubahan
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0 translate-y-1"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-green-600 flex items-center gap-1.5 font-medium">
                            <CheckCircle size={16} /> Berhasil disimpan.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
