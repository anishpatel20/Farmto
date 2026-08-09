import {
    SearchIcon,
    UserIcon,
    TruckIcon,
} from "lucide-animated";

import { Link } from "react-router-dom";

export default function ContactUs() {
    return (
        <div className="w-full bg-[#FAF7F2] text-gray-800">

            {/* ================= HERO ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 text-center">

                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-green-500/10 border border-green-400/20 flex items-center justify-center">

                        <UserIcon
                            size={34}
                            className="text-green-400"
                        />

                    </div>

                    <p className="text-green-400 font-semibold tracking-wider uppercase mb-4">
                        Get In Touch
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Contact Us
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        Have a question about FarmTo? We'd love to hear from
                        you. Get in touch with our team.
                    </p>

                </div>

            </section>


            {/* ================= CONTACT INFO ================= */}
            <section className="py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            WE ARE HERE TO HELP
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            How Can We Help?
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Whether you are a farmer, buyer, or simply want
                            to learn more about FarmTo, feel free to reach out.
                        </p>

                    </div>


                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

                        {/* Email */}
                        <div className="bg-white rounded-2xl p-8 text-center border border-green-100 shadow-sm hover:shadow-lg transition-all duration-300">

                            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                <SearchIcon size={30} />

                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Email Us
                            </h3>

                            <p className="text-gray-600 mb-3">
                                Have a question or need assistance?
                            </p>

                            <p className="text-green-700 font-semibold">
                                support@farmto.com
                            </p>

                        </div>


                        {/* Customer Support */}
                        <div className="bg-white rounded-2xl p-8 text-center border border-green-100 shadow-sm hover:shadow-lg transition-all duration-300">

                            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                <UserIcon size={30} />

                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Customer Support
                            </h3>

                            <p className="text-gray-600 mb-3">
                                Need help with your FarmTo experience?
                            </p>

                            <p className="text-green-700 font-semibold">
                                We're here to help
                            </p>

                        </div>


                        {/* Order Support */}
                        <div className="bg-white rounded-2xl p-8 text-center border border-green-100 shadow-sm hover:shadow-lg transition-all duration-300">

                            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                <TruckIcon size={30} />

                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Order Support
                            </h3>

                            <p className="text-gray-600 mb-3">
                                Have a question about your order?
                            </p>

                            <p className="text-green-700 font-semibold">
                                Contact our support team
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= MESSAGE SECTION ================= */}
            <section className="bg-green-50 py-16 md:py-20">

                <div className="max-w-4xl mx-auto px-6 text-center">

                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-green-100">

                        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                            <SearchIcon size={30} />

                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
                            Have Questions?
                        </h2>

                        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                            For questions about products, orders, becoming a
                            farmer, or using the FarmTo marketplace, our team
                            is happy to help.
                        </p>

                        <a
                            href="mailto:support@farmto.com" //when click on it redirect to any mail sending tool 
                            className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition-colors"
                        >
                            <SearchIcon
                                size={20}
                                className="mr-2"
                            />

                            Email FarmTo
                        </a>

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-5xl mx-auto px-6 py-16 text-center">

                    <TruckIcon
                        size={44}
                        className="mx-auto text-green-400 mb-5"
                    />

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Explore FarmTo
                    </h2>

                    <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                        Discover fresh agricultural products and connect
                        directly with farmers.
                    </p>

                    <Link
                        to="/marketplace"
                        className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-white font-semibold transition-colors"
                    >
                        <SearchIcon
                            size={20}
                            className="mr-2"
                        />

                        Explore Marketplace
                    </Link>

                </div>

            </section>

        </div>
    );
}