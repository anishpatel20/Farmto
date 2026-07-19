import { Link } from "react-router-dom"
import about_bgi from "../../assets/about_bgi.jpeg";
import buyer from "../../assets/buyer.jpeg";
import seller from "../../assets/farmer.jpeg";

import { HeartIcon, ShieldCheckIcon, HandCoinsIcon, CircleCheckIcon,ArrowRightIcon } from "lucide-animated";
export default function GetStart() {
    return (
        <div className="">
            <div className="h-90" style={{ backgroundImage: `url(${about_bgi})` }}>
                <div className="px-10 py-10">
                    <h1 className="text-3xl font-bold">Get Started with</h1>
                    <h1 className="text-3xl text-green-700 font-bold">FarmCycle</h1>
                    <p className="pt-2">Join out community and be a part of a movement that <br />
                        reduce waste,support farmer, and feed animals <br />
                        while protecting our planet</p>

                    <div className="flex gap-5 py-7">
                        <i class="fa-solid fa-leaf text-2xl text-green-700 pt-1"></i>
                        <span>
                            <h3 className="font-bold">Sustainable</h3>
                            <p >Reduce waste and<br /> create a better future</p>
                        </span>

                        <ShieldCheckIcon className="text-green-700" />
                        <span>
                            <h3 className="font-bold">Trusted</h3>
                            <p>Verified users and <br /> secure transactions</p>
                        </span>


                        <HeartIcon className="text-green-700" />
                        <span className="">
                            <h3 className="font-bold">Impactful</h3>
                            <p>Support farmers, <br /> animal and the enivronment</p>
                        </span>
                    </div>
                </div>
            </div>

            <div>
                <div className="flex pt-5 items-center justify-center gap-5">
                    <HandCoinsIcon size={37} className="text-green-700" />
                    <span>
                        <h1 className="text-2xl font-bold">Choose how you want to get started</h1>
                        <p className="text-sm text-center text-gray-600">select an option below to continue</p>
                    </span>
                </div>

                <div className="flex flex-cols gap-2 justify-center my-5">
                    <div className="h-70 w-150 bg-green-100 grid grid-cols-12 rounded-lg">
                        <div className="col-span-5 flex items-center justify-center">
                            <img src={seller} alt="Seller" className="h-50 w-50 rounded-[50%]" />
                        </div>

                        <div className="col-span-7">
                            <h2 className="text-green-500 text-xl font-bold pt-4">I am a Farmer / Seller</h2>
                            <p>List and sell your farm waste or buy-products <br /> to buyers and support animal nutrition.</p>
                            <div className="text-sm pt-2 text-green-500">
                                <p className="flex pb-1" ><CircleCheckIcon size={20} /> &nbsp; List your waste in minutes</p>
                                <p className="flex pb-1" ><CircleCheckIcon size={20} /> &nbsp; Reached verified income</p>
                                <p className="flex pb-1" ><CircleCheckIcon size={20} /> &nbsp; Earn extra income</p>
                                <p className="flex pb-1" ><CircleCheckIcon size={20} /> &nbsp; Make a positive impact</p>
                            </div>
                            <Link to={"/seller"}>
                                <button type="button" className="w-[80%] bg-green-800 text-white h-10 my-5 rounded-xl hover:bg-green-700 flex gap-2 items-center justify-center"> Continue as seller <ArrowRightIcon/></button>
                            </Link>
                        </div>
                    </div>

                    <div className="h-70 w-150 bg-green-100 grid grid-cols-12 rounded-lg">
                        <div className="col-span-5 flex items-center justify-center">
                            <img src={buyer} alt="Seller" className="h-50 w-50 rounded-[50%]" />
                        </div>

                        <div className="col-span-7">
                            <h2 className="text-blue-800 text-xl font-bold pt-4">I am a Buyer</h2>
                            <p>Find quality farm waste for animal feed, <br /> compost,biogas or other uses.</p>
                            <div className="text-sm pt-2 text-black">
                                <p className="flex pb-1" ><CircleCheckIcon size={20} className="text-blue-600"/> &nbsp; Browse quality listings</p>
                                <p className="flex pb-1" ><CircleCheckIcon size={20} className="text-blue-600"/> &nbsp; connect with trusted seller</p>
                                <p className="flex pb-1" ><CircleCheckIcon size={20} className="text-blue-600"/> &nbsp; Secure payments</p>
                                <p className="flex pb-1" ><CircleCheckIcon size={20} className="text-blue-600"/> &nbsp; Reliable delivery</p>
                            </div>
                            
                            <Link to={"/marketplace"}>
                                <button type="button" className="w-[80%] bg-blue-800 text-white h-10 my-5 rounded-xl hover:bg-blue-700 flex gap-2 items-center justify-center"> Continue as Buyer <ArrowRightIcon/></button>
                            </Link>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}