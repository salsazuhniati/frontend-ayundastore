import DangerButton from "@/Components/DangerButton";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import Modal from "@/Components/Modal";
import SecondaryButton from "@/Components/SecondaryButton";
import TextInput from "@/Components/TextInput";
import { useForm } from "@inertiajs/react";
import { useState, useRef } from "react";
import { ShieldAlert } from "lucide-react";

export default function DeleteUserForm({ className = "" }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
    } = useForm({
        password: "",
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();
        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        reset();
    };

    return (
        <section
            className={`${className} bg-white p-6 lg:p-8 rounded-2xl border border-rose-100 shadow-sm`}
        >
            <header className="flex items-start gap-4 mb-8">
                <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0">
                    <ShieldAlert size={22} />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        Hapus Akun
                    </h2>
                    <p className="mt-1 text-sm text-gray-400">
                        Setelah akun Anda dihapus, semua sumber daya dan datanya
                        akan dihapus secara permanen.
                    </p>
                </div>
            </header>

            <div className="max-w-xl">
                <p className="text-sm text-gray-500 leading-relaxed">
                    Sebelum menghapus akun Anda, harap unduh data atau informasi
                    penting apa pun yang ingin Anda simpan dari dashboard ini.
                </p>

                <div className="mt-6">
                    <DangerButton
                        onClick={confirmUserDeletion}
                        className="px-5 py-3 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white font-semibold rounded-xl text-sm border-none normal-case tracking-normal transition-all"
                    >
                        Hapus Akun Permanen
                    </DangerButton>
                </div>
            </div>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form
                    onSubmit={deleteUser}
                    className="p-6 bg-white rounded-2xl"
                >
                    <h2 className="text-lg font-bold text-gray-800">
                        Apakah Anda yakin ingin menghapus akun?
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Silakan masukkan kata sandi Anda untuk mengonfirmasi
                        bahwa Anda ingin menghapus akun ini secara permanen.
                    </p>

                    <div className="mt-6">
                        <InputLabel
                            htmlFor="password"
                            value="Kata Sandi"
                            className="sr-only"
                        />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:bg-white focus:border-rose-500 focus:ring-1 focus:ring-rose-500 focus:outline-none transition-all"
                            placeholder="Masukkan kata sandi Anda"
                            isFocused
                        />
                        <InputError
                            message={errors.password}
                            className="mt-2 text-xs"
                        />
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton
                            onClick={closeModal}
                            className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl text-sm border-none normal-case tracking-normal transition-all"
                        >
                            Batal
                        </SecondaryButton>
                        <DangerButton
                            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-sm border-none normal-case tracking-normal transition-all"
                            disabled={processing}
                        >
                            Hapus Akun
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
