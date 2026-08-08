import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import {EyeIcon,EyeOffIcon,LockIcon} from "lucide-animated";
import { useState } from "react";

import { changePassword } from "../../api/userApi";
import { useToast } from "../../context/ToastContext";

export default function ChangePassword() {

    const navigate = useNavigate();
    const { showToast } = useToast();

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
        reset,
    } = useForm();

    const newPassword = watch("newPassword");

    const onSubmit = async (data) => {

        try {

            const res = await changePassword({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword,
            });

            showToast(res.message);
            reset();
            navigate("/profile");

        } catch (error) {

            showToast(
                error.response?.data?.message ||
                "Failed to change password"
            );

        }

    };

    return (

        <div className="max-w-xl mx-auto py-10 px-4">
            <title>Change Password - FarmTo</title>
            <div className="bg-white rounded-xl shadow-lg p-8">

                <div className="flex items-center gap-3 mb-8">

                    {/* <Lock className="text-green-600" size={30} /> */}

                    <div>

                        <h2 className="text-3xl font-bold">
                            Change Password
                        </h2>

                        <p className="text-gray-500">
                            Keep your account secure
                        </p>

                    </div>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                >

                    {/* Current Password */}

                    <div>

                        <label className="font-semibold block mb-2">
                            Current Password
                        </label>

                        <div className="relative">

                            <input
                                type={showCurrent ? "text" : "password"}
                                {...register("currentPassword", {
                                    required: "Current password is required",
                                })}
                                className="w-full border rounded-lg p-3 pr-12 focus:ring-2 focus:ring-green-500 outline-none"
                            />

                            <button
                                type="button"
                                onClick={() => setShowCurrent(!showCurrent)}
                                className="absolute right-4 top-3.5"
                            >
                                {showCurrent ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
                            </button>

                        </div>

                        <p className="text-red-500 text-sm mt-1">
                            {errors.currentPassword?.message}
                        </p>

                    </div>

                    {/* New Password */}

                    <div>

                        <label className="font-semibold block mb-2">
                            New Password
                        </label>

                        <div className="relative">

                            <input
                                type={showNew ? "text" : "password"}
                                {...register("newPassword", {
                                    required: "New password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Minimum 6 characters",
                                    },
                                })}
                                className="w-full border rounded-lg p-3 pr-12 focus:ring-2 focus:ring-green-500 outline-none"
                            />

                            <button
                                type="button"
                                onClick={() => setShowNew(!showNew)}
                                className="absolute right-4 top-3.5"
                            >
                                {showNew ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
                            </button>

                        </div>

                        <p className="text-red-500 text-sm mt-1">
                            {errors.newPassword?.message}
                        </p>

                    </div>

                    {/* Confirm Password */}

                    <div>

                        <label className="font-semibold block mb-2">
                            Confirm Password
                        </label>

                        <div className="relative">

                            <input
                                type={showConfirm ? "text" : "password"}
                                {...register("confirmPassword", {
                                    required: "Confirm your password",
                                    validate: (value) =>
                                        value === newPassword ||
                                        "Passwords do not match",
                                })}
                                className="w-full border rounded-lg p-3 pr-12 focus:ring-2 focus:ring-green-500 outline-none"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirm(!showConfirm)}
                                className="absolute right-4 top-3.5"
                            >
                                {showConfirm ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
                            </button>

                        </div>

                        <p className="text-red-500 text-sm mt-1">
                            {errors.confirmPassword?.message}
                        </p>

                    </div>

                    {/* Buttons */}

                    <div className="flex justify-end gap-4 pt-4">

                        <Link
                            to="/profile"
                            className="border border-gray-400 px-5 py-3 rounded-lg hover:bg-gray-100 transition"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition disabled:opacity-50"
                        >
                            {isSubmitting
                                ? "Updating..."
                                : "Update Password"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
}