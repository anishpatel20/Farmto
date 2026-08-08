import { Link } from "react-router-dom";
// import bgi from '../../assets/bgi.png';
import { ArrowRightIcon } from "lucide-animated";
import desktopBg from "../../assets/bgi.png";
import mobileBg from "../../assets/bgi-mobile.png";

export default function () {
    return (
        <div
            className="h-[80vh] md:min-h-screen bg-no-repeat bg-cover bg-top md:bg-center flex justify-start pt-[70px] lg:pt-0 lg:mt-[-70px] sm:pt-0 sm:mt-[-70px] relative"
            style={{
                backgroundImage: `url(${window.innerWidth < 768 ? mobileBg : desktopBg})`,
            }}
        >

            <title>Home Page</title>
            {/* <div className="bg-gradient-to-r from-black from-0% via-transparent via-100% to-transparent to-100% w-full"> */}
            <div className="sm:mt-16 sm:mt-40 px-6 sm:pl-10">
                <div>
                    <p className="text-green-700 font-black">GO GREEN, GORW TOGETHER</p>
                    <h1 className="text-3xl sm:text-4xl font-semibold text-white">From Farm to Kitchen</h1>
                    <h1 className="text-green-700 text-3xl sm:text-4xl font-semibold">Nothing Goes to Waste.</h1>
                    <p className=" text-white mt-2 max-w-xl">Join FarmTo-the sustainable marketplace connecting farmers,
                        buyers, and dairy farms. Reduce waste, earn more, and
                        build a greener tomorrow.
                    </p>

                </div>

                <div className="mt-10 flex flex-col sm:flex-row gap-6">
                    <Link to={"/marketplace"}>
                        <div className="text-white h-10 bg-green-600 w-full sm:w-60  flex justify-center items-center rounded-xl " style={{ boxShadow: "5px 5px 12px black" }}>
                            <p>Explore Marketplace  </p>
                            <ArrowRightIcon />
                        </div>
                    </Link>

                    <Link to={"/waste-marketplace"}>
                        <div className="text-white h-10 border w-full sm:w-54 flex justify-center items-center rounded-xl p-2">
                            <p>Explore waste to Feed </p>
                            <ArrowRightIcon />
                        </div>
                    </Link>
                </div>

                <div>

                </div>
            </div>
            {/* </div> */}
        </div>
    );
}