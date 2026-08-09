
import {
    SearchIcon,
    UserIcon,
    TruckIcon,
} from "lucide-animated";

import { Link } from "react-router-dom";

export default function HowItWorks() {

    const steps = [
        {
            number: "01",
            icon: UserIcon,
            title: "Farmers List Products",
            description:
                "Farmers add their fresh produce with product details, quantity, price, harvest date, location, and images.",
        },
        {
            number: "02",
            icon: SearchIcon,
            title: "Buyers Discover Products",
            description:
                "Buyers browse FarmTo and use search and filters to find fresh vegetables, fruits, grains, and other farm products.",
        },
        {
            number: "03",
            icon: SearchIcon,
            title: "Find What You Need",
            description:
                "Search for products, explore categories, and compare available fresh produce from different farmers.",
        },
        {
            number: "04",
            icon: UserIcon,
            title: "Place Your Order",
            description:
                "Select the products you need, review your cart, confirm your details, and place your order.",
        },
        {
            number: "05",
            icon: UserIcon,
            title: "Farmers Manage Orders",
            description:
                "Farmers receive orders from buyers and manage their order status through the seller dashboard.",
        },
        {
            number: "06",
            icon: TruckIcon,
            title: "Fresh Produce Delivered",
            description:
                "Once the order is confirmed and prepared, the fresh produce is delivered to the buyer.",
        },
    ];

    const benefits = [
        {
            icon: UserIcon,
            title: "For Buyers",
            description:
                "Discover fresh farm produce and purchase directly from farmers.",
        },
        {
            icon: UserIcon,
            title: "For Farmers",
            description:
                "Reach more customers and sell agricultural products through FarmTo.",
        },
        {
            icon: TruckIcon,
            title: "For Sustainable Delivery",
            description:
                "Connect agricultural products with buyers and make the journey from farm to customer more efficient.",
        },
    ];

    return (
        <div className="w-full bg-[#FAF7F2] text-gray-800">

            {/* ================= HERO ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 text-center">

                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-500/10 border border-green-400/20 mb-6">

                        <UserIcon
                            size={34}
                            className="text-green-400"
                        />

                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        How FarmTo Works
                    </h1>

                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        FarmTo connects farmers and buyers through a simple
                        marketplace that makes fresh agricultural products
                        easier to discover, sell, and purchase.
                    </p>

                </div>

            </section>


            {/* ================= INTRO ================= */}
            <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">

                <div className="max-w-3xl mx-auto text-center">

                    <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm mb-4">
                        Simple. Direct. Sustainable.
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
                        From Farm to Your Door
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        FarmTo simplifies the journey between farmers and
                        buyers. Farmers can showcase their products while
                        buyers can discover and purchase fresh produce from
                        the marketplace.
                    </p>

                </div>

            </section>


            {/* ================= HOW IT WORKS ================= */}
            <section className="bg-white py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-14">

                        <p className="text-green-600 font-semibold mb-2">
                            THE PROCESS
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Six Simple Steps
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Everything you need to buy and sell fresh produce
                            through FarmTo.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {steps.map((step) => {

                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="group relative bg-[#FAF7F2] rounded-2xl p-7 border border-green-100 hover:border-green-300 hover:shadow-xl transition-all duration-300"
                                >

                                    {/* Step Number */}
                                    <div className="absolute top-5 right-5 text-4xl font-bold text-green-100 group-hover:text-green-200 transition-colors">
                                        {step.number}
                                    </div>


                                    {/* Icon */}
                                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-100 text-green-700 mb-6 group-hover:bg-green-700 group-hover:text-white transition-all duration-300">

                                        <Icon size={28} />

                                    </div>


                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {step.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {step.description}
                                    </p>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>


            {/* ================= BUYER / FARMER ================= */}
            <section className="py-16 md:py-20 bg-green-50">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            One Platform, Two Journeys
                        </h2>

                        <p className="text-gray-600 mt-4">
                            FarmTo makes buying and selling simple.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


                        {/* ================= BUYER ================= */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">

                            <div className="flex items-center gap-4 mb-7">

                                <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-green-700">

                                    <UserIcon size={28} />

                                </div>

                                <div>

                                    <h3 className="text-2xl font-bold">
                                        For Buyers
                                    </h3>

                                    <p className="text-gray-500">
                                        Find and purchase fresh produce
                                    </p>

                                </div>

                            </div>


                            <div className="space-y-5">

                                {[
                                    "Browse the marketplace",
                                    "Search and filter products",
                                    "View product details",
                                    "Add products to your cart",
                                    "Place your order",
                                    "Track your order status",
                                ].map((item, index) => (

                                    <div
                                        key={item}
                                        className="flex items-center gap-4"
                                    >

                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold text-sm">
                                            {index + 1}
                                        </div>

                                        <span className="text-gray-700">
                                            {item}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* ================= FARMER ================= */}
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">

                            <div className="flex items-center gap-4 mb-7">

                                <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-green-700">

                                    <UserIcon size={28} />

                                </div>

                                <div>

                                    <h3 className="text-2xl font-bold">
                                        For Farmers
                                    </h3>

                                    <p className="text-gray-500">
                                        Sell directly to buyers
                                    </p>

                                </div>

                            </div>


                            <div className="space-y-5">

                                {[
                                    "Create your farmer account",
                                    "Add your fresh produce",
                                    "Set quantity and pricing",
                                    "Receive buyer orders",
                                    "Manage order status",
                                    "Deliver products to buyers",
                                ].map((item, index) => (

                                    <div
                                        key={item}
                                        className="flex items-center gap-4"
                                    >

                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold text-sm">
                                            {index + 1}
                                        </div>

                                        <span className="text-gray-700">
                                            {item}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= BENEFITS ================= */}
            <section className="py-16 md:py-20 bg-white">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            WHY FARMTO?
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Benefits for Everyone
                        </h2>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

                        {benefits.map((benefit) => {

                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={benefit.title}
                                    className="text-center p-8 rounded-2xl bg-[#FAF7F2] border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                                >

                                    <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                        <Icon size={30} />

                                    </div>

                                    <h3 className="text-xl font-bold mb-3">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {benefit.description}
                                    </p>

                                </div>
                            );

                        })}

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">

                    <TruckIcon
                        size={48}
                        className="mx-auto text-green-400 mb-5"
                    />

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Get Started?
                    </h2>

                    <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                        Discover fresh produce from local farmers or start
                        selling your products on FarmTo today.
                    </p>


                    <div className="flex flex-col sm:flex-row justify-center gap-4">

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


                        <Link
                            to="/auth/register"
                            className="inline-flex items-center justify-center px-7 py-3 rounded-xl border border-green-400 hover:bg-green-800 font-semibold transition-colors"
                        >
                            <UserIcon
                                size={20}
                                className="mr-2"
                            />

                            Join FarmTo

                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}