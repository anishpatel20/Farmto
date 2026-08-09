import {
    SearchIcon,
    UserIcon,
    TruckIcon,
} from "lucide-animated";

import { Link } from "react-router-dom";

export default function HelpDesk() {
    const helpOptions = [
        {
            icon: UserIcon,
            title: "Account & Profile",
            description:
                "Get help with registration, login, your profile, and account settings.",
        },
        {
            icon: SearchIcon,
            title: "Products & Marketplace",
            description:
                "Need help finding products, searching categories, or understanding listings?",
        },
        {
            icon: TruckIcon,
            title: "Orders & Delivery",
            description:
                "Find help with your orders, order status, and the delivery process.",
        },
    ];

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
                        Support Center
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        How Can We Help?
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        Find helpful information about your FarmTo account,
                        marketplace, orders, and more.
                    </p>

                </div>

            </section>


            {/* ================= HELP OPTIONS ================= */}
            <section className="py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            SUPPORT TOPICS
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            What Do You Need Help With?
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Choose a topic to find information that can help
                            you use FarmTo.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

                        {helpOptions.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="group bg-white rounded-2xl p-8 border border-green-100 shadow-sm hover:shadow-xl hover:border-green-300 transition-all duration-300"
                                >

                                    <div className="w-16 h-16 mb-6 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center group-hover:bg-green-700 group-hover:text-white transition-all duration-300">

                                        <Icon size={30} />

                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {item.description}
                                    </p>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>


            {/* ================= COMMON HELP ================= */}
            <section className="bg-white py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            COMMON QUESTIONS
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Quick Help
                        </h2>

                    </div>


                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-green-100">

                            <h3 className="font-bold text-lg text-gray-900 mb-2">
                                How do I create an account?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Click the Register option and provide the
                                required information to create your FarmTo
                                account.
                            </p>

                        </div>


                        <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-green-100">

                            <h3 className="font-bold text-lg text-gray-900 mb-2">
                                How can I find products?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Visit the Marketplace and use search and
                                category filters to discover available
                                products.
                            </p>

                        </div>


                        <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-green-100">

                            <h3 className="font-bold text-lg text-gray-900 mb-2">
                                How can I track my order?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                You can view your orders from your account
                                and check the current order status.
                            </p>

                        </div>


                        <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-green-100">

                            <h3 className="font-bold text-lg text-gray-900 mb-2">
                                How can I become a seller?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Farmers can use FarmTo's seller features to
                                list their agricultural products for buyers.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= CONTACT SUPPORT ================= */}
            <section className="py-16 md:py-20 bg-green-50">

                <div className="max-w-4xl mx-auto px-6">

                    <div className="bg-white rounded-3xl p-8 md:p-12 text-center border border-green-100 shadow-sm">

                        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                            <SearchIcon size={30} />

                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Still Need Help?
                        </h2>

                        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
                            If you couldn't find the information you were
                            looking for, our team is happy to help.
                        </p>

                        <Link
                            to="/contact-us"
                            className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition-colors"
                        >
                            <UserIcon
                                size={20}
                                className="mr-2"
                            />

                            Contact Us
                        </Link>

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

                    <p className="text-green-100 text-lg mb-8">
                        Discover fresh products and connect with farmers.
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