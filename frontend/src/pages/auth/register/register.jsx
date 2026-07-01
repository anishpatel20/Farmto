import Logo from "../../../components/logo";
import login_bgi from '../../../assets/login_bgi.png';
import { useState } from "react";
import { Link } from "react-router-dom";

export default function register() {

    let [Formdata, SetFormdata] = useState({ fullname: "", phone_number: "", email: "", password: "", confirm_password: "" });
    let [Role, SetRole] = useState("farmer");

    let handleChange = (event) => {
        event.preventDefault();
        SetFormdata((currentData) => {
            return { ...currentData, [event.target.name]: event.target.value };
        });
    }

    let handleRoleChange = (event) => {
        event.preventDefault();
        SetRole(event.target.value);
    }

    return (
        <div className="h-screen bg-cover bg-center flex justify-start mt-[-70px]" style={{ opacity: 0.9, backgroundImage: `url(${login_bgi})` }}>
            <div className=" grid grid-cols-12 gap-4 w-full bg-gradient-to-r from-black from-0% via-transparent via-50% to-transprant to-100% ">
                <div className=" ml-10 mt-30 col-span-4">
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

                <div className="col-span-3">
                </div>
                {/* <div></div> */}
                {/* <div></div> */}

                <div className="col-span-5 rounded-4xl bg-white ml-7 h-[88%] mt-19 mr-15 flex flex-col items-center p-5" style={{ boxShadow: "5px 5px 12px black" }}>

                    <div className="text-center">
                        <h1 className="text-3xl font-semibold">Create Account</h1>
                        <p>Join FarmTo and start your journey today.</p>
                    </div>




                    <form action="" className="mt-5">

                        <div className="flex justify-between">
                            <button className={`h-12 w-[45%] mb-3 rounded-xl border transition-all duration-300
                                    ${Role === "farmer"
                                    ? "border-green-600 bg-green-50 text-green-700 shadow-md"
                                    : "border-gray-300 hover:border-green-400"
                                }`}
                                value="farmer" onClick={handleRoleChange}>
                                🌾Farmer
                            </button>

                            <button className={`h-12 w-[45%] rounded-xl border transition-all duration-300
                                    ${Role === "buyer"
                                    ? "border-green-600 bg-green-50 text-green-700 shadow-md"
                                    : "border-gray-300 hover:border-green-400"
                                }`} 
                                value="buyer" onClick={handleRoleChange}>🛒Buyer</button>
                        </div>


                        <div className="grid grid-cols-2  gap-4 mb-2">
                            <span>

                                <label htmlFor="fullname" className="block text-left mt-2"> <i className="fa-solid fa-user"></i>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    id="fullname" name="fullname"
                                    value={Formdata.fullname}
                                    onChange={handleChange}
                                    className="border rounded-lg w-[100%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                            </span>


                            <span>


                                <label htmlFor="phone_number" className="block text-left mt-2"> <i className="fa-solid fa-phone"></i>Phone Number</label>
                                <input
                                    type="text"
                                    placeholder="Enter your phone number"
                                    id="phone_number" name="phone_number"
                                    value={Formdata.phone_number}
                                    onChange={handleChange}
                                    className="border rounded-lg w-[100%] ml-[-10px] h-10 pl-5 mt-1"
                                />
                            </span>


                        </div>



                        <label htmlFor="email" className=""> <i className="fa-solid fa-envelope"></i> Email Address</label>
                        <br />
                        <input
                            type="email"
                            placeholder="Please enter your email"
                            id="email" name="email"
                            value={Formdata.email}
                            onChange={handleChange}
                            className="border rounded-lg w-[100%] ml-[-10px] h-10 pl-5 mt-1 mb-2" />

                        <br />

                        <i class="fa-solid fa-lock"></i>
                        <label htmlFor="password">Password</label>
                        <input type="password"
                            name="password" id="password"
                            placeholder="Enter your password"
                            value={Formdata.password}
                            onChange={handleChange}
                            className="border rounded-lg w-[100%] ml-[-10px] h-10 p-5 mt-1" />

                        <br />


                        <label htmlFor="confirm_password" className="block text-left mt-2"><i class="fa-solid fa-lock"></i>Confirm Password</label>
                        <input type="password"
                            name="confirm_password" id="confirm_password"
                            placeholder="Confirm your password"
                            value={Formdata.confirm_password}
                            onChange={handleChange}
                            className="border rounded-lg w-[100%] ml-[-10px] h-10 p-5 mt-1" />




                        <input type="checkbox" name="remember" id="remember" className="mt-2" />
                        <label htmlFor="remember" className="mt-2 ml-1 text-sm">I agree to the Terms & Conditions and Privacy Policy</label>
                        <br />


                        <button className="w-[90%] border h-15 rounded-2xl mt-3 bg-green-700 text-white">Create Account</button>
                    </form>

                    <div className="mt-5">

                    </div>

                    <p>Already have an account?</p>
                    <Link to={"/auth/login"} className="text-green-600">Login</Link>

                </div>
            </div>
        </div>
    );
}