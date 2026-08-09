import { useState } from "react";
import {
    SearchIcon,
    UserIcon,
    TruckIcon,
} from "lucide-animated";

import { Link } from "react-router-dom";

export default function FAQs() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "What is FarmTo?",
            answer:
                "FarmTo is a sustainable agricultural marketplace that connects farmers with buyers. Farmers can list their fresh produce, while buyers can discover and purchase products through the marketplace.",
        },
        {
            question: "How do I create a FarmTo account?",
            answer:
                "Click on the Register option from the navigation bar and provide the required information. After registration, you can log in and access your FarmTo account.",
        },
        {
            question: "How can I find fresh products?",
            answer:
                "Visit the Marketplace page to browse available products. You can search for products and use category filters to find vegetables, fruits, grains, and other available produce.",
        },
        {
            question: "How do I add a product to my cart?",
            answer:
                "Open a product from the Marketplace and select the quantity you want to purchase. Then use the Add to Cart option to add the product to your cart.",
        },
        {
            question: "How do I place an order?",
            answer:
                "Add the products you want to purchase to your cart. Review your cart and proceed through the checkout process to place your order.",
        },
        {
            question: "Where can I see my orders?",
            answer:
                "After placing an order, you can view your orders from the My Orders section of your account.",
        },
        {
            question: "How can farmers sell products on FarmTo?",
            answer:
                "Farmers can create an account and use the seller features to add agricultural products to the marketplace. Listed products can then be discovered by buyers.",
        },
        {
            question: "Can I update or remove my product listing?",
            answer:
                "Yes. Sellers can manage their product listings through their seller dashboard, including updating product information or removing listings when required.",
        },
        {
            question: "How can I reset my password?",
            answer:
                "If you forget your password, use the Forgot Password option on the login page. Follow the instructions sent to your registered email address to reset your password.",
        },
        {
            question: "How can I contact FarmTo support?",
            answer:
                "You can visit our Help Desk or Contact Us page if you need assistance or have a question that is not answered here.",
        },
    ];

    const toggleFAQ = (index) => {
        setOpenIndex((current) =>
            current === index ? null : index
        );
    };

    return (
        <div className="w-full bg-[#FAF7F2] text-gray-800">

            {/* ================= HERO ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 text-center">

                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-green-500/10 border border-green-400/20 flex items-center justify-center">

                        <SearchIcon
                            size={34}
                            className="text-green-400"
                        />

                    </div>

                    <p className="text-green-400 font-semibold tracking-wider uppercase mb-4">
                        Support Center
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Frequently Asked Questions
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        Find quick answers to common questions about using
                        the FarmTo marketplace.
                    </p>

                </div>

            </section>


            {/* ================= FAQ SECTION ================= */}
            <section className="py-16 md:py-20">

                <div className="max-w-4xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            QUICK ANSWERS
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            How Can We Help?
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Click a question to view its answer.
                        </p>

                    </div>


                    {/* FAQ Items */}
                    <div className="space-y-4">

                        {faqs.map((faq, index) => {

                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={faq.question}
                                    className={`bg-white rounded-2xl border transition-all duration-300 ${
                                        isOpen
                                            ? "border-green-300 shadow-md"
                                            : "border-gray-100 hover:border-green-200"
                                    }`}
                                >

                                    {/* Question */}
                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        className="w-full px-6 py-5 flex items-center justify-between gap-5 text-left"
                                    >

                                        <span className="text-base md:text-lg font-semibold text-gray-900">
                                            {faq.question}
                                        </span>


                                        <span
                                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xl font-medium transition-all duration-300 ${
                                                isOpen
                                                    ? "bg-green-700 text-white rotate-45"
                                                    : "bg-green-100 text-green-700"
                                            }`}
                                        >
                                            +
                                        </span>

                                    </button>


                                    {/* Answer */}
                                    <div
                                        className={`grid transition-all duration-300 ${
                                            isOpen
                                                ? "grid-rows-[1fr]"
                                                : "grid-rows-[0fr]"
                                        }`}
                                    >

                                        <div className="overflow-hidden">

                                            <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                                                {faq.answer}
                                            </p>

                                        </div>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </section>


            {/* ================= SUPPORT CARDS ================= */}
            <section className="bg-white py-16 md:py-20">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-12">

                        <p className="text-green-600 font-semibold mb-2">
                            STILL NEED HELP?
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            We're Here For You
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Didn't find the answer you were looking for?
                            Choose one of the options below.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto">

                        {/* Help Desk */}
                        <Link
                            to="/help-desk"
                            className="group bg-[#FAF7F2] rounded-2xl p-8 border border-green-100 hover:border-green-300 hover:shadow-lg transition-all duration-300"
                        >

                            <div className="w-14 h-14 mb-5 rounded-xl bg-green-100 text-green-700 flex items-center justify-center group-hover:bg-green-700 group-hover:text-white transition-all duration-300">

                                <UserIcon size={28} />

                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Visit Help Desk
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Find helpful information about accounts,
                                products, orders, and the FarmTo marketplace.
                            </p>

                        </Link>


                        {/* Contact */}
                        <Link
                            to="/contact"
                            className="group bg-[#FAF7F2] rounded-2xl p-8 border border-green-100 hover:border-green-300 hover:shadow-lg transition-all duration-300"
                        >

                            <div className="w-14 h-14 mb-5 rounded-xl bg-green-100 text-green-700 flex items-center justify-center group-hover:bg-green-700 group-hover:text-white transition-all duration-300">

                                <TruckIcon size={28} />

                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Contact Us
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Have a specific question? Get in touch with
                                the FarmTo team for assistance.
                            </p>

                        </Link>

                    </div>

                </div>

            </section>


            {/* ================= MARKETPLACE CTA ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-5xl mx-auto px-6 py-16 text-center">

                    <SearchIcon
                        size={44}
                        className="mx-auto text-green-400 mb-5"
                    />

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Explore FarmTo?
                    </h2>

                    <p className="text-green-100 text-lg mb-8">
                        Discover fresh agricultural products from farmers.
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