import Logo from "../../../components/logo";
import login_bgi from '../../../assets/login_bgi.png';
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../../../validation/loginSchema";
import api from "../../../api/axios";

//now login funtion is written into context/AuthContext.jsc 
import { useAuth } from "../../../context/AuthContext";

export default function Login() {

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
            remember: false,
        },
    });

    const [serverError, SetServerError] = useState("");
    const navigate = useNavigate();


    const { login } = useAuth();// we login through context

    const onSubmit = async (data) => {
        SetServerError("");
        const { remember, ...payload } = data;
        try {
            await login(payload); // goes through context now, so user state updates
            
            // No localStorage.setItem("token", ...)
            // navigate("/");
            window.location.href = "/marketplace";
            
        } catch (error) {
            if (error.response) {
                const errorData = error.response.data;

                if (errorData.field) {
                    setError(errorData.field, {
                        type: "manual",
                        message: errorData.message,
                    });
                } else {
                    SetServerError(errorData.message);
                }
            } 
            else
                 {
                SetServerError("Something went wrong. Please try again.");
            }
        }
    };


    return (
        <div className="min-h-screen bg-cover bg-center flex justify-start pt-20 pb-10 mt-[-80px]" style={{ opacity: 0.9, backgroundImage: `url(${login_bgi})` }}>
            <title>Login - FarmTo</title>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-full bg-gradient-to-r from-black from-0% via-transparent via-50% to-transprant to-100% ">
                <div className="hidden lg:block ml-10 mt-30 col-span-4">
                    <p className="text-green-700 rounded-lg  p-1 mt-20 border w-85 ">SUSTAINABLE AGRICULTURE PLATFORM</p>
                    <h1 className="mt-10 text-4xl text-white font-semibold">
                        Connecting
                        <br />
                        Farmers,
                        <br />
                        Bussiness &
                        <br />

                    </h1>
                    <h1 className="text-4xl text-green-700 font-semibold">Communities</h1>
                    <p className=" mt-5 text-white">self freshproduce,reduce waste <br /> and build a greener future.</p>
                </div>

                <div className="hidden lg:block col-span-3">
                </div>

                <div className="col-span-1 lg:col-span-5 rounded-[2rem] bg-white mx-4 lg:ml-7 min-h-[80%] mt-6 lg:mt-18 lg:mr-15 flex flex-col items-center shadow-2xl px-6 sm:px-10 lg:px-16 py-10 ">

                    <div className="flex flex-col items-center">
                        <Logo />
                    </div>

                    <div className="text-center mt-6">
                        <h1 className="text-3xl font-bold">Welcome Back👋</h1>
                        <p className="text-gray-600 mt-1">Login to continue managing your Marketplace</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 w-full flex flex-col gap-4">

                        <div>
                            <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium mb-1">
                                <i className="fa-solid fa-envelope"></i> Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Please enter your email"
                                id="email"
                                {...register("email")}
                                className={`border rounded-xl w-full h-12 px-4 outline-none focus:ring-2 focus:ring-green-600 transition ${errors.email ? "border-red-600" : "border-black-900"
                                    }`}
                            />
                            <p className="text-red-600 text-sm h-2 mt-1 truncate">{errors.email?.message}</p>
                        </div>

                        <div>
                            <label htmlFor="password" className="flex items-center gap-2 text-sm font-medium mb-1">
                                <i className="fa-solid fa-lock"></i> Password
                            </label>
                            <input type="password"
                                id="password"
                                placeholder="Enter your password"
                                {...register("password")}
                                className={`border rounded-xl w-full h-12 px-4 outline-none focus:ring-2 focus:ring-green-600 transition ${errors.password ? "border-red-600" : "border-black-900"
                                    }`}
                            />
                            <p className="text-red-600 text-sm h-2 mt-1 truncate">{errors.password?.message}</p>
                        </div>

                        <div>
                            <p>
                                Forgot your password? <Link to={"/forgot-password"} className="text-green-700 font-medium">Reset Password</Link>
                            </p>
                        </div>

                        <div className="flex items-center gap-2 -mt-2">
                            <input type="checkbox" id="remember" {...register("remember")} className="h-4 w-4" />
                            <label htmlFor="remember" className="text-sm">Remember Me</label>
                        </div>
                                
                        <p className="text-red-600 text-sm text-center h-5 -mt-2 ">{serverError}</p>


                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-14  rounded-full -mt-3 bg-green-700 text-white font-semibold hover:bg-green-800 transition disabled:opacity-60"
                        >
                            {isSubmitting ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-700">Don't have an account?</p>
                        <Link to={"/auth/register"} className="text-green-700 font-medium">Create Account</Link>
                    </div>

                </div>
            </div>
        </div>
    );
}