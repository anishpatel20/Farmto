import { Link } from "react-router-dom"
import about from "../../assets/about.png";
import buyer from "../../assets/buyer.jpeg";
import seller from "../../assets/farmer.jpeg";
import plant_hand from "../../assets/plant_hand.jpeg";
import IconDetail from "../../components/icon_with_detail";
import { HeartIcon, ShieldCheckIcon, HandCoinsIcon, CircleCheckIcon, ArrowRightIcon,UserCheckIcon,FlameIcon ,BrainIcon, UsersIcon,SparklesIcon  } from "lucide-animated";
import { Users } from "lucide-react";

export default function About() {
    return (
        <div className="">
            <div className="h-120 px-10 py-12 -mt-5" style={{ backgroundImage: `url(${about})` }}>
                <div className="flex text-4xl gap-4 font-bold">
                    <h1>About</h1>
                    <h1 className="text-green-700 ">FarmCycle</h1>
                </div>
                <p className="pt-1 text-green-700">Turning farm waste into value, building a sustinable future.</p>
                <p className="pt-3">FarmCycle is a digital marketplace that connects farmers, buyers and livestock <br /> owners to trade farm waste easily and responsibly. Our mission is to reduce  <br />waste, support animal nutrition, and promote a circular and sustainable <br />agriculture ecosystem</p>

                <div className="pt-10 grid grid-cols-8">

                    <span className="flex flex-col  col-span-1">
                        <i className="fa-solid fa-recycle text-green-700 text-2xl ml-10"></i>
                        <p className="text-green-800 py-1">Reduce Waste</p>
                        <p>Minimize farm waste <br /> and protect the <br /> environment.</p>
                    </span>

                    <span className="flex flex-col  col-span-1">
                        <i className="fa-solid fa-cow text-green-700 text-2xl ml-10"></i>
                        <p className="text-green-800 py-1">Feed Animals</p>
                        <p>Minimize farm waste <br /> and protect the <br /> environment.</p>
                    </span>

                    <span className="flex flex-col  col-span-1">
                        <i className="fa-solid fa-user text-green-700 text-2xl ml-10"></i>
                        <p className="text-green-800 py-1">Empower Farmers</p>
                        <p>Minimize farm waste <br /> and protect the <br /> environment.</p>
                    </span>

                    <span className="flex flex-col  col-span-2 ">
                        <i className="fa-solid fa-globe text-green-700 text-2xl ml-10"></i>
                        <p className="text-green-800 py-1">Sustainable Future</p>
                        <p>Promote recycling and build  <br />a  greener planet for future <br /> generations.</p>
                    </span>
                </div>
            </div>

            <div className="bg-gray-300 p-10">
                <div className="grid grid-cols-12 flex">
                    <div className="col-span-7 flex justify-between">
                        <div>
                            <p className="text-green-700 text-sm font-bold">OUR JOURNEY</p>
                            <h1 className="text-2xl font-bold">Building connections, <br />creating impact <br /></h1>
                        </div>

                        <div>
                            <p>FarmCycle was founded with a simple idea - farm waste <br />should never go to waste. We bridge the gap between <br /> farmers who have surplus waste and those who can <br /> use it to feed animals, grow businesses, and build a <br /> sustainable tomorrow.</p>

                            <Link to={"/getStart"}>
                                <button type="button" className="w-[50%] bg-green-800 text-white h-10 my-5 rounded-xl hover:bg-green-700 flex gap-2 items-center justify-center"> Join Our Mission <ArrowRightIcon /></button>
                            </Link>
                        </div>
                    </div>
                    
                    <div className="col-span-5 flex items-center justify-center">
                        <img src={plant_hand} alt="plant"  className="h-60 w-80 rounded-3xl"/>
                    </div>
                </div>

                <div className="px-15 mt-7 flex flex-col items-center">
                    <h1 className="text-lg text-green-700 font-semibold">OUR CORE VALUES</h1>
                    <div className="h-40 w-full bg-green-100  rounded-lg grid grid-cols-5 flex  items-center p-5 gap-5">
                        <div>
                            <IconDetail icon={BrainIcon} heading="Sustainability" text="we belive in creating a better tommorow through responsible recource use."/>
                        </div>

                        <div>
                            <IconDetail icon={ShieldCheckIcon} heading="Transparency" text="We ensure clear, fair and trustworthy transaction for everyone."/>
                       
                        </div>

                        <div>
                            <IconDetail icon={FlameIcon} heading="Innovation" text="We use technology to solve real-world problem in agriculture"/>
                       
                        </div>

                        <div>
                                <IconDetail icon={UsersIcon} heading="Community" text="We build strong connections and support rural communities."/>
                       
                        </div>

                        <div>
                            <IconDetail icon={SparklesIcon} heading="Integrity" text="We are committed to honesty. quality and accountability in everything we do."/>
                       
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
}