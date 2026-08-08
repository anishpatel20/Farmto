import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";

import { getProfile, updateProfile } from "../../api/userApi";
import defaultImage from "../../assets/user_default.avif";

import { useAuth } from "../../context/AuthContext";


export default function EditProfile() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { setUser } = useAuth();

    const [loading, setLoading] = useState(true);
    const [user, setLocalUser] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [preview, setPreview] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            fullName: "",
            phone: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
        },
    });
    

    useEffect(() => {
        fetchProfile();
    }, []);


    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            setLocalUser(data.user);

            reset({
                fullName: data.user.fullName,
                phone: data.user.phone,
                address: data.user.address,
                city: data.user.city,
                state: data.user.state,
                pincode: data.user.pincode,
            });
        } catch (error) {
            showToast(error.response?.data?.message || "Failed to load profile");
        } finally {
            setLoading(false);
        }
    };


    const onSubmit = async (data) => {
        try {
            const formData = new FormData();

            formData.append("fullName", data.fullName);
            formData.append("phone", data.phone);
            formData.append("address", data.address);
            formData.append("city", data.city);
            formData.append("state", data.state);
            formData.append("pincode", data.pincode);

            if (selectedImage) {
                formData.append("image", selectedImage);
            }

            const res = await updateProfile(formData);
            setUser(res.user);
            showToast(res.message);

            navigate("/profile");

        } catch (error) {

            showToast(
                error.response?.data?.message ||
                "Failed to update profile"
            );

        }

    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setSelectedImage(file);
        setPreview(URL.createObjectURL(file));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <h2 className="text-xl font-semibold">Loading...</h2>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <h2 className="text-xl font-semibold">User profile not found.</h2>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <title>Edit Profile - FarmTo</title>

            <div className="bg-white shadow-lg rounded-xl p-8">

                <div className="flex flex-col items-center mb-8">

                    <img
                        src={
                            preview ||
                            user.profileImage?.url ||
                            defaultImage
                        }
                        alt={user.name}
                        className="w-36 h-36 rounded-full object-cover border-4 border-green-600"
                    />

                    <label className="mt-4 cursor-pointer bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
                        Change Photo
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />

                    </label>

                    <h2 className="text-3xl font-bold mt-5">
                        Edit Profile
                    </h2>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid md:grid-cols-2 gap-6"
                >

                    {/* Name */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            Full Name
                        </label>

                        <input
                            type="text"
                            {...register("fullName", {
                                required: "Full name is required",
                            })}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.fullName?.message}
                        </p>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            Phone
                        </label>

                        <input
                            type="text"
                            {...register("phone", {
                                pattern: {
                                    value: /^[0-9]{10}$/,
                                    message: "Enter a valid 10-digit phone number",
                                },
                            })}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.phone?.message}
                        </p>
                    </div>

                    {/* Address */}
                    <div className="md:col-span-2">
                        <label className="block mb-2 font-semibold">
                            Address
                        </label>

                        <textarea
                            rows="3"
                            {...register("address")}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500 resize-none"
                        />
                    </div>

                    {/* City */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            City
                        </label>

                        <input
                            type="text"
                            {...register("city")}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    {/* State */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            State
                        </label>

                        <input
                            type="text"
                            {...register("state")}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                        />
                    </div>

                    {/* Pincode */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            Pincode
                        </label>

                        <input
                            type="text"
                            {...register("pincode", {
                                pattern: {
                                    value: /^[0-9]{6}$/,
                                    message: "Enter a valid 6-digit pincode",
                                },
                            })}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                        />

                        <p className="text-red-500 text-sm mt-1">
                            {errors.pincode?.message}
                        </p>
                    </div>

                    {/* Email (Read Only) */}
                    <div>
                        <label className="block mb-2 font-semibold">
                            Email
                        </label>

                        <input
                            type="email"
                            value={user.email}
                            readOnly
                            className="w-full border rounded-lg p-3 bg-gray-100 cursor-not-allowed"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="md:col-span-2 flex justify-end gap-4 mt-6">

                        <Link
                            to="/profile"
                            className="px-6 py-3 rounded-lg border border-gray-400 hover:bg-gray-100 transition"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition disabled:opacity-50"
                        >
                            {isSubmitting ? "Saving..." : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};
