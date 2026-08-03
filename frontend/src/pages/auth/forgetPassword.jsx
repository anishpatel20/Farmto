import {useState} from "react";
import { useForm } from "react-hook-form";
import { Link , useNavigate } from "react-router-dom";
import { forgotPassword } from "../../api/authApi";
import { useToast } from "../../context/ToastContext";

export default function ForgetPassword() {

    const [emailSent, setEmailSent] = useState(false);
    const navigate = useNavigate();
    const { showToast } = useToast();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm();


    const onSubmit = async (data) => {
        try {
            const response = await forgotPassword(data.email);
            showToast(response.message, "success");
            setEmailSent(true);
            reset();

            setTimeout(() => {
                setEmailSent(false);
                navigate("/auth/login");
            }, 5000);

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
                        Forgot Password
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Enter your email address and we'll send you a password reset link.
                    </p>
                </div>

                {/* Success Message */}
                {emailSent && (
                    <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4">
                        <h3 className="font-semibold text-green-700">
                            ✅ Check your email
                        </h3>

                        <p className="mt-2 text-sm text-green-700">
                            If an account with that email exists, a password reset
                            link has been sent.
                        </p>

                        <p className="mt-1 text-sm text-green-700">
                            Please check your inbox and spam folder.
                        </p>
                    </div>
                )}

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    {/* Email */}
                    <div>

                        <label className="block mb-2 font-medium text-gray-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            className={`w-full rounded-lg border px-4 py-3 outline-none transition-all
                                ${errors.email
                                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                    : "border-gray-300 focus:border-green-600 focus:ring-2 focus:ring-green-200"
                                }`}
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value:
                                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Please enter a valid email",
                                },
                            })}
                        />

                        {errors.email && (
                            <p className="mt-2 text-sm text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button type="submit"
                        disabled={isSubmitting}
                        className={`w-full rounded-lg py-3 font-semibold text-white transition-all
                            ${isSubmitting
                                ? "cursor-not-allowed bg-green-400"
                                : "bg-green-700 hover:bg-green-800"
                            }`}
                    >
                        {isSubmitting ? "Sending Reset Link...": "Send Reset Link"}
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