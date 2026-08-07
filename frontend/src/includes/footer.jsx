import footer_link from "../components/footer_link";
import Logo from "../components/logo";
import { FacebookIcon,TwitterIcon,InstagramIcon,LinkedinIcon,YoutubeIcon ,ChevronRightIcon } from "lucide-animated";
import Footer_link from "../components/footer_link";


export default function Footer() {

    return (
        <footer className="w-full">
            <div className="bg-green-900 text-white w-full mx-auto bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950  " 
            style={{ boxShadow: "5px 5px 12px black" }}>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 p-5">
                    <div className="">
                        <Logo/>
                        <p className="text-[13px] pl-4 pt-2 ">
                            FarmTo is a Sustainable marketplace
                            <br />
                            connecting farmers, buyers, and dairy
                            <br />
                            farms. Reduce waste , earn more , and 
                            <br />
                            Grow together.
                        </p>

                        <div>
                            <h3 className="p-5 text-green-400">Follow Us</h3>
                            <div className="flex gap-5">
                            <FacebookIcon/>
                            <TwitterIcon/>
                            <InstagramIcon/>
                            <LinkedinIcon/>
                            <YoutubeIcon/>
                            </div>
                        </div>


                    </div>

                    <div>
                        <h3 className="text-green-400 text-lg text-center">MarketPlace</h3>
                        <div className="pl-2 md:pl-15">
                            <Footer_link name={"Fresh Produce"} path={"/"}/>
                            <Footer_link name={"Vegetables"}/>
                            <Footer_link name={"Fruits"}/>
                            <Footer_link name={"Grains & Cereals"}/>
                            <Footer_link name={"All Categories"}/>

                        </div>
                    </div>

                    <div>
                     <h3 className="text-green-400 text-lg text-center">Waste to Feed</h3>
                        <div className="pl-2 md:pl-15">
                            <Footer_link name={"Vegetable Waste"}/>
                            <Footer_link name={"Fruit Waste"}/>
                            <Footer_link name={"Crop Residue"}/>
                            <Footer_link name={"Feed Request"}/>
                        </div>
                    </div>
                
                    <div>
                        <h3 className="text-green-400 text-lg text-center">Company</h3>
                        <div className="pl-2 md:pl-15">
                            <Footer_link name={"About Us"}/>
                            <Footer_link name={"How It Works"}/>
                            <Footer_link name={"Our Imapact"}/>
                            <Footer_link name={"Contact Us"}/>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-green-400 text-lg text-center">Support</h3>
                        <div className="pl-2 md:pl-15">
                            <Footer_link name={"Help Desk"}/>
                            <Footer_link name={"FAQs"}/>
                            <Footer_link name={"Shipping & delivery"}/>
                            <Footer_link name={"Terms & Conditions"}/>
                            <Footer_link name={"Privacy policy"}/>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}