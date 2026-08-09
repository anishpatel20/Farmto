import Logo from "../../../components/logo";
import login_bgi from '../../../assets/login_bgi.png';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerSchema } from "../../../validation/registerSchema";

import api from "../../../api/axios";



export default function register() {

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            role: "farmer",
            fullName: "",
            phone_number: "",
            email: "",
            password: "",
            confirm_password: "",
            remember: false,
        },
    });






    const currentRole = watch("role");// farmer or buyer 

    const [serverError, SetServerError] = useState("");
    const navigate = useNavigate();



    const onSubmit = async (data) => {
        SetServerError("");

        // Remove confirm_password before sending
        // Takes out (extracts) confirm_password.
        // Puts everything else into a new object called payload.
        const { confirm_password, remember, ...payload } = data;

        try {
            const response = await api.post("/auth/register", payload);
            // await api.post("/auth/register", payload);
            console.log(response.data);

            navigate("/auth/login");

        } catch (error) {

            if (error.response) {

                const errorData = error.response.data;

                if (errorData.field) {
                    setError(errorData.field, {
                        type: "manual",
                        message: errorData.message,
                    });
                }
                else {
                    SetServerError(errorData.message || "Registration failed");
                }

            }
            else {
                SetServerError("Something went wrong. Please try again.");
            }
        }
    };





    return (
        <div className="min-h-screen bg-cover bg-center flex justify-start pt-20 pb-10 pt-[70px] lg:pt-0 mt-[-70px]" style={{ opacity: 0.9, backgroundImage: `url(${login_bgi})` }}>
            <title>Register - FarmTo</title>
            <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-4 w-full bg-gradient-to-r from-black from-0% via-transparent via-50% to-transprant to-100% ">
                <div className="hidden lg:block ml-10 mt-30 col-span-4">
                    <p className="text-green-700 rounded-lg  p-1 mt-20 border w-85 ">SUSTAINABLE AGRICULTURE PLATFORM</p>
                    <h1 className="mt-10 text-4xl text-white font-semibold">
                        Join the Movement
                        <br />
                        Grow Together,
                        <br />


                    </h1>
                    <h1 className="text-4xl text-green-700 font-semibold">Sustain Forever.</h1>
                    <p className=" mt-5 text-white">Create your account and be a part of <br /> a sustainable agriculture ecosystem.</p>
                </div>

                <div className="hidden lg:block col-span-3">
                </div>

                <div className="col-span-1 lg:col-span-5 rounded-4xl bg-white mx-4 lg:ml-7 w-auto lg:w-[90%] min-h-[88%] mt-6 lg:mt-19 lg:mr-15 flex flex-col items-center p-5" style={{ boxShadow: "5px 5px 12px black" }}>

                    <div className="text-center">
                        <h1 className="text-3xl font-semibold">Create Account</h1>
                        <p>Join FarmTo and start your journey today.</p>
                    </div>




                    <form onSubmit={handleSubmit(onSubmit)} className="mt-5">

                        <div className="flex justify-between">
                            <button type="button" className={`h-12 w-[45%] mb-3 rounded-xl border transition-all duration-300
                                    ${currentRole === "farmer"
                                    ? "border-green-600 bg-green-50 text-green-700 shadow-md"
                                    : "border-gray-300 hover:border-green-400"
                                }`}
                                onClick={() => setValue("role", "farmer", { shouldValidate: true })}>
                                🌾Farmer
                            </button>

                            <button type="button" className={`h-12 w-[45%] rounded-xl border transition-all duration-300
                                    ${currentRole === "buyer"
                                    ? "border-green-600 bg-green-50 text-green-700 shadow-md"
                                    : "border-gray-300 hover:border-green-400"
                                }`}
                                onClick={() => setValue("role", "buyer", { shouldValidate: true })}>
                                🛒Buyer
                            </button>
                        </div>
                        {errors.role && <p className="text-red-600 text-sm mb-2">{errors.role.message}</p>}


                        <div className="grid grid-cols-1 sm:grid-cols-2  gap-4 mb-2">
                            <span>

                                <label htmlFor="fullName" className="block text-left mt-2"> <i className="fa-solid fa-user"></i>Full Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    id="fullName" name="fullName"
                                    {...register("fullName")}

                                    className="border rounded-lg w-[100%] ml-[-10px] h-10 pl-5 mt-1"
                                />

                                <span className="overflow-x-auto whitespace-nowrap">

                                    {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName.message}</p>}
                                </span>

                            </span>


                            <span>
                                <label htmlFor="phone" className="block text-left mt-2"> <i className="fa-solid fa-phone"></i>Phone Number</label>
                                <input
                                    type="text"
                                    placeholder="Enter your phone number"
                                    id="phone" name="phone"
                                    {...register("phone")}
                                    className="border rounded-lg w-[100%] ml-[-10px] h-10 pl-5 mt-1"
                                />

                                {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}

                            </span>
                        </div>


                        <label htmlFor="email" className=""> <i className="fa-solid fa-envelope"></i> Email Address</label>
                        <br />
                        <input
                            type="email"
                            placeholder="Please enter your email"
                            id="email" name="email"
                            {...register("email")}
                            className="border rounded-lg w-[100%] ml-[-10px] h-10 pl-5 mt-1 mb-2" />

                        {errors.email && <p className="text-red-600 text-sm mb-2">{errors.email.message}</p>}


                        {/* <br /> */}

                        <i className="fa-solid fa-lock"></i>
                        <label htmlFor="password">Password</label>
                        <input type="password"
                            name="password" id="password"
                            placeholder="Enter your password"
                            {...register("password")}
                            className="border rounded-lg w-[100%] ml-[-10px] h-10 p-5 mt-1" />
                        {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}

                        {/* <br /> */}


                        <label htmlFor="confirm_password" className="block text-left mt-2"><i className="fa-solid fa-lock"></i>Confirm Password</label>
                        <input type="password"
                            name="confirm_password" id="confirm_password"
                            placeholder="Confirm your password"
                            {...register("confirm_password")}
                            className="border rounded-lg w-[100%] ml-[-10px] h-10 p-5 mt-1" />
                        {errors.confirm_password && <p className="text-red-600 text-sm mt-1">{errors.confirm_password.message}</p>}


                        <input type="checkbox" id="remember" {...register("remember")} className="mt-2" />
                        <label htmlFor="remember" className="mt-2 ml-1 text-sm text-green-700">
                            <Link to={"/terms"}>
                            I agree to the Terms & Conditions and Privacy Policy
                            </Link>
                        </label>
                        {errors.remember && <p className="text-red-600 text-sm mt-1">{errors.remember.message}</p>}
                        {/* <br /> */}

                        {serverError && <p className="text-red-600 text-sm mt-2 text-center">{serverError}</p>}

                        <button type="submit" disabled={isSubmitting} className="w-[90%] border h-15 rounded-2xl mt-3 bg-green-700 text-white disabled:opacity-60">
                            {isSubmitting ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    <div className="mt-5">

                    </div>

                    <p>Already have an account?</p>
                    <Link to={"/auth/login"} className="text-green-700">Login</Link>

                </div>
            </div>
        </div>
    );
}