import Logo from "../../../components/logo";
import login_bgi from '../../../assets/login_bgi.png';
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {

    let [Formdata, SetFormdata] = useState({ email: "",password:"" });


    let handleChange = (event)=>{
        event.preventDefault();
        SetFormdata((currentData)=>{
            return {...currentData,[event.target.name]: event.target.value};
        });
    }

    
    return (
        <div className="h-screen bg-cover bg-center flex justify-start mt-[-70px]" style={{ opacity: 0.9, backgroundImage: `url(${login_bgi})` }}>
            <div className=" grid grid-cols-12 gap-4 w-full bg-gradient-to-r from-black from-0% via-transparent via-50% to-transprant to-100% ">
                <div className=" ml-10 mt-30 col-span-4">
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

                <div className="col-span-3">
                </div>
                {/* <div></div> */}
                {/* <div></div> */}

                <div className="col-span-5 rounded-4xl bg-white ml-7 h-[80%] mt-25 mr-15 flex flex-col items-center " style={{ boxShadow: "5px 5px 12px black" }}>
                    
                    <div className="mr-9 mt-5">
                        <Logo />
                    </div>

                    <div className="text-center">
                        <h1 className="text-3xl font-semibold mt-7">Welcome Back👋</h1>
                        <p>Login to continue managing your Marketplace</p>
                    </div>

                    <form action="" className="mt-7">
                        <i className="fa-solid fa-envelope"></i>
                        <label htmlFor="email" className="">  Email Address</label>
                        <br />
                        <input 
                        type="email" 
                        placeholder="Please enter your email" 
                        id="email" name="email" 
                        value={Formdata.email}
                        onChange={handleChange}
                        className="border rounded-lg w-[100%] ml-[-10px] h-12 pl-5 mt-1"/>

                        <br />
                        <br />
                        
                        <i class="fa-solid fa-lock"></i>
                        <label htmlFor="password">Password</label>
                        <input type="password" 
                        name="password" id="password"  
                        placeholder="Enter your password" 
                        value={Formdata.password}
                        onChange={handleChange}
                        className="border rounded-lg w-[100%] ml-[-10px] h-12 p-5 mt-1"/>

                        
                        <input type="checkbox" name="remember" id="remember" className="mt-2" />
                        <label htmlFor="remember" className="mt-2 ml-1">Remember Me</label>
                        <br />
                        <button className="w-[90%] border h-15 rounded-2xl mt-3 bg-green-700 text-white">Login</button>
                    </form>

                    <div className="mt-5">

                    </div>

                    <p>Don't have an account?</p>
                    <Link to={"/auth/register"} className="text-green-700">Create Account</Link>

                </div>
            </div>
        </div>
    );
}