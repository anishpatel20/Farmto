import {
    SearchIcon,
    UserIcon,
    TruckIcon,
} from "lucide-animated";

import { Link } from "react-router-dom";

export default function OurImpact() {

    const impactAreas = [
        {
            icon: UserIcon,
            title: "Empowering Farmers",
            description:
                "FarmTo gives farmers a digital marketplace where they can showcase their produce, reach buyers directly, and manage their orders.",
        },
        {
            icon: SearchIcon,
            title: "Reducing Food Waste",
            description:
                "By connecting available agricultural produce with buyers, FarmTo aims to reduce the amount of fresh food that goes unsold and wasted.",
        },
        {
            icon: TruckIcon,
            title: "Better Farm-to-Buyer Connection",
            description:
                "FarmTo creates a direct connection between farmers and buyers, helping fresh products move more efficiently from farms to customers.",
        },
    ];

    const challenges = [
        "Unsold agricultural produce",
        "Limited access to customers",
        "Dependence on intermediaries",
        "Difficulty finding fresh local produce",
    ];

    const solutions = [
        "Digital product marketplace",
        "Direct farmer-to-buyer connection",
        "Online order management",
        "Simple product discovery and filtering",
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

                    <p className="text-green-400 font-semibold tracking-wider uppercase mb-4">
                        Our Impact
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Growing a More Sustainable Future
                    </h1>

                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        FarmTo is built to create a stronger connection between
                        farmers, buyers, and sustainable agriculture while
                        helping reduce the waste of valuable farm produce.
                    </p>

                </div>

            </section>


            {/* ================= INTRO ================= */}
            <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">

                <div className="max-w-3xl mx-auto text-center">

                    <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm mb-4">
                        Why FarmTo Matters
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
                        Turning Challenges Into Opportunities
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        Farmers work hard to produce the food we depend on,
                        but access to the right buyers can be challenging.
                        FarmTo aims to bridge this gap through technology and
                        create a more connected agricultural marketplace.
                    </p>

                </div>

            </section>


            {/* ================= IMPACT AREAS ================= */}
            <section className="bg-white py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-14">

                        <p className="text-green-600 font-semibold mb-2">
                            MAKING A DIFFERENCE
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Where FarmTo Creates Impact
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Our platform focuses on three important areas of
                            the agricultural marketplace.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

                        {impactAreas.map((item) => {

                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="group bg-[#FAF7F2] rounded-2xl p-8 border border-green-100 hover:border-green-300 hover:shadow-xl transition-all duration-300"
                                >

                                    <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center mb-6 group-hover:bg-green-700 group-hover:text-white transition-all duration-300">

                                        <Icon size={30} />

                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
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


            {/* ================= PROBLEM / SOLUTION ================= */}
            <section className="py-16 md:py-20 bg-green-50">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            FROM PROBLEM TO SOLUTION
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Creating a Better Agricultural Marketplace
                        </h2>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Problem */}
                        <div className="bg-white rounded-2xl p-8 border border-red-100 shadow-sm">

                            <div className="flex items-center gap-4 mb-7">

                                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600 font-bold text-xl">
                                    !
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900">
                                    The Challenge
                                </h3>

                            </div>


                            <div className="space-y-4">

                                {challenges.map((challenge) => (

                                    <div
                                        key={challenge}
                                        className="flex items-start gap-3"
                                    >

                                        <div className="w-2 h-2 rounded-full bg-red-500 mt-2.5 flex-shrink-0" />

                                        <p className="text-gray-600">
                                            {challenge}
                                        </p>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* Solution */}
                        <div className="bg-white rounded-2xl p-8 border border-green-100 shadow-sm">

                            <div className="flex items-center gap-4 mb-7">

                                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-700">

                                    <SearchIcon size={25} />

                                </div>

                                <h3 className="text-2xl font-bold text-gray-900">
                                    The FarmTo Approach
                                </h3>

                            </div>


                            <div className="space-y-4">

                                {solutions.map((solution) => (

                                    <div
                                        key={solution}
                                        className="flex items-start gap-3"
                                    >

                                        <div className="w-2 h-2 rounded-full bg-green-600 mt-2.5 flex-shrink-0" />

                                        <p className="text-gray-600">
                                            {solution}
                                        </p>

                                    </div>

                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= THREE PILLARS ================= */}
            <section className="bg-white py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            OUR APPROACH
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Built Around Three Principles
                        </h2>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* Farmers */}
                        <div className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">

                            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                <UserIcon size={30} />

                            </div>

                            <h3 className="text-xl font-bold mb-3">
                                People
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Supporting farmers and creating better
                                connections between producers and buyers.
                            </p>

                        </div>


                        {/* Marketplace */}
                        <div className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">

                            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                <SearchIcon size={30} />

                            </div>

                            <h3 className="text-xl font-bold mb-3">
                                Accessibility
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Making agricultural products easier to
                                discover, compare, and purchase online.
                            </p>

                        </div>


                        {/* Sustainability */}
                        <div className="text-center p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">

                            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center">

                                <TruckIcon size={30} />

                            </div>

                            <h3 className="text-xl font-bold mb-3">
                                Sustainability
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Encouraging a more efficient journey for
                                agricultural products and helping prevent
                                unnecessary waste.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= FUTURE VISION ================= */}
            <section className="py-16 md:py-20 bg-[#FAF7F2]">

                <div className="max-w-4xl mx-auto px-6 text-center">

                    <p className="text-green-600 font-semibold mb-2">
                        LOOKING AHEAD
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Our Vision for the Future
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        We envision FarmTo growing into a platform that helps
                        more farmers access digital markets, gives buyers
                        better access to fresh produce, and encourages more
                        responsible use of agricultural resources.
                    </p>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        Every connection between a farmer and a buyer is a
                        step toward a more connected and sustainable food
                        ecosystem.
                    </p>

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
                        Be Part of the Change
                    </h2>

                    <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                        Explore fresh agricultural products and support a
                        more connected farm-to-buyer marketplace.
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