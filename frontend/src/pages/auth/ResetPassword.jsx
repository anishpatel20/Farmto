import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useToast } from "../../context/ToastContext";
import { resetPassword } from "../../api/authApi";
import { useState } from "react";

export default function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm();


    const onSubmit = async (data) => {
        try {
            const response = await resetPassword(token, data.password);

            showToast(response.message, "success");

            setTimeout(() => {
                navigate("/auth/login");
            }, 1500);
        } catch (error) {
            showToast(error.response?.data?.message || "Something went wrong. Please try again.", "error");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Reset Password
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Create a new password for your account.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    {/* Password */}
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            New Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            className={`w-full rounded-lg border px-4 py-3 outline-none transition-all ${errors.password
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-green-600 focus:ring-2 focus:ring-green-200"
                                }`}
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message:
                                        "Password must be at least 6 characters",
                                },
                            })}
                        />

                        {errors.password && (
                            <p className="mt-2 text-sm text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block mb-2 font-medium text-gray-700">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            placeholder="Confirm new password"
                            className={`w-full rounded-lg border px-4 py-3 outline-none transition-all ${errors.confirmPassword
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-green-600 focus:ring-2 focus:ring-green-200"
                                }`}
                            {...register("confirmPassword", {
                                required: "Confirm Password is required",
                                validate: (value) =>
                                    value === watch("password") ||
                                    "Passwords do not match",
                            })}
                        />

                        {errors.confirmPassword && (
                            <p className="mt-2 text-sm text-red-500">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full rounded-lg py-3 font-semibold text-white transition-all ${isSubmitting
                                ? "cursor-not-allowed bg-green-400"
                                : "bg-green-700 hover:bg-green-800"
                            }`}
                    >
                        {isSubmitting
                            ? "Resetting Password..."
                            : "Reset Password"}
                    </button>
                </form>

                {/* Divider */}
                <div className="my-6 border-t"></div>

                {/* Login Link */}
                <div className="text-center">
                    <p className="text-gray-600">
                        Remember your password?
                    </p>

                    <Link
                        to="/auth/login"
                        className="mt-2 inline-block font-semibold text-green-700 hover:text-green-800"
                    >
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );


}