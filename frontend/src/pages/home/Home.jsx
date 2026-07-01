import { Link } from "react-router-dom";
import bgi from '../../assets/bgi.png';
import { ArrowRightIcon } from "lucide-animated";

export default function(){
    return(
        <div className="h-screen bg-cover bg-center flex justify-start mt-[-70px]"
        style={{ opacity:0.9 , backgroundImage: `url(${bgi})` }}>
            <title>Home Page</title>
            <div className="bg-gradient-to-r from-black from-0% via-transparent via-100% to-transparent to-100%">

            
            <div className="mt-40 pl-10">
                <div>
                    <p className="text-green-700 font-black">GO GREEN, GORW TOGETHER</p>
                    <h1 className="text-4xl font-semibold text-white">From Farm to Kitchen</h1>
                    <h1 className="text-green-700 text-4xl font-semibold">Nothing Goes to Waste.</h1>
                    <p className=" text-white mt-2">Join FarmTo-the sustainable marketplace connecting farmers.
                        <br />
                        buyers, and dairy farms.Reduce waste,earn more,and
                        <br />
                        build a greener tomorrow.
                    </p>

                </div>
                
                <div className="mt-10 flex gap-6">
                    <Link to={"/marketplace"}>
                    <div className="text-white h-10 bg-green-600 w-50  flex justify-center items-center rounded-xl " style={{ boxShadow: "5px 5px 12px black" }}>
                        <p>Explore Marketplace  </p>
                        <ArrowRightIcon/>
                    </div>
                    </Link>

                    <Link to={"/waste-marketplace"}>
                    <div className="text-white h-10 border w-54 flex justify-center items-center rounded-xl p-2">
                        <p>Explore waste to Feed </p>
                        <ArrowRightIcon/>
                    </div>
                    </Link>
                </div>

                <div>

                </div>
            </div>
            </div>
        </div>
    );
}