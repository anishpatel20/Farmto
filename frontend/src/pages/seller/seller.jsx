import { HeartHandshakeIcon } from "lucide-animated";
import seller_bgi from '../../assets/seller_bgi.png';
import { Link } from "react-router-dom";

export default function Seller() {
    return (
        <div className="pt-10 pb-5 px-5 flex flex-col">
            <title>Seller Dashboard - FarmTo</title>
            <div className="text-2xl font-bold flex gap-3 ml-3">
                <p>
                    Welcome back,Farmer
                </p>
                <HeartHandshakeIcon className="text-red-500" />
            </div>
            <p className="ml-3">Here's what's happening with your farm business today.</p>


            <div className="min-h-100 w-full sm:w-[95%] border border-green-500 mt-10 mb-10 rounded-2xl shadow-2xl shadow-black " style={{
                opacity: 0.9,
                backgroundImage: `url(${seller_bgi})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}>
                <div className="h-full bg-gradient-to-r from-green-800 from-0% via-transparent via-70% to-transparent to-80% rounded-2xl ">

                    <div className="text-white py-10 px-6 sm:px-10">
                        <h1 className="text-2xl sm:text-3xl font-semibold mb-3">What do you want to sell today?</h1>
                        <p >List your fresh produce or farm waste and reach</p>
                        <p>thousands of nearby buyers.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-5 sm:gap-10 text-lg px-6 sm:ml-10 pb-10">
                
                    <Link to={"/add-product"}>
                    <button type="button" className="w-full sm:w-auto text-white bg-gray-900 py-4 sm:py-7 px-6 sm:px-10 rounded-2xl hover:bg-gray-800 "> <i className="fa-solid fa-plus"></i> Add Fresh product </button>
                    </Link>

                    <Link to={"/add-waste-feed"}>
                    <button type="button" className="w-full sm:w-auto text-green-800 py-4 sm:py-7 px-6 sm:px-10 bg-white rounded-2xl font-semibold hover:bg-green-100"> <i className="fa-solid fa-plus"></i> Add Waste Listing</button>
                     </Link>

                    <Link to={"/seller/orders"}>
                        <button type="button" className="w-full sm:w-auto text-green-800 py-4 sm:py-7 px-6 sm:px-10 bg-white rounded-2xl font-semibold hover:bg-green-100"> <i className="fa-solid fa-plus"></i>View Orders</button>
                     </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}