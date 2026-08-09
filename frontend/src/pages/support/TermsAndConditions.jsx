import { Link } from "react-router-dom";

export default function TermsAndConditions() {
    const sections = [
        {
            title: "1. Acceptance of Terms",
            content: (
                <p>
                    By accessing or using FarmTo, you agree to follow these
                    Terms & Conditions. If you do not agree with any part of
                    these terms, please do not use the platform.
                </p>
            ),
        },
        {
            title: "2. About FarmTo",
            content: (
                <p>
                    FarmTo is an agricultural marketplace designed to connect
                    farmers and buyers. Farmers can list agricultural products,
                    while buyers can discover products and place orders through
                    the platform.
                </p>
            ),
        },
        {
            title: "3. User Accounts",
            content: (
                <p>
                    Users are responsible for providing accurate information
                    when creating an account. You are responsible for keeping
                    your account credentials secure and for all activity
                    performed through your account.
                </p>
            ),
        },
        {
            title: "4. Product Listings",
            content: (
                <p>
                    Sellers are responsible for providing accurate information
                    about their products, including product name, quantity,
                    price, description, and other listing details. Product
                    information should not be misleading or inaccurate.
                </p>
            ),
        },
        {
            title: "5. Orders",
            content: (
                <p>
                    Buyers are responsible for reviewing their cart and order
                    information before placing an order. Once an order is
                    placed, its status may be updated by the relevant seller
                    according to the order management process.
                </p>
            ),
        },
        {
            title: "6. Payments",
            content: (
                <p>
                    Any payment functionality available on FarmTo is subject
                    to the payment methods and conditions provided during
                    checkout. Users should review the final order amount
                    before completing a purchase.
                </p>
            ),
        },
        {
            title: "7. Prohibited Activities",
            content: (
                <>
                    <p className="mb-4">
                        Users should not use FarmTo for activities that may
                        harm the platform, other users, or the marketplace.
                    </p>

                    <ul className="list-disc pl-6 space-y-2">
                        <li>Providing false or misleading information.</li>
                        <li>Creating accounts for fraudulent purposes.</li>
                        <li>Attempting to access another user's account.</li>
                        <li>Uploading inappropriate or unlawful content.</li>
                        <li>Attempting to disrupt or misuse the platform.</li>
                    </ul>
                </>
            ),
        },
        {
            title: "8. Marketplace Responsibility",
            content: (
                <p>
                    FarmTo provides the marketplace platform for connecting
                    buyers and sellers. Users are responsible for the accuracy
                    of the information they provide and for communicating
                    appropriately with other users.
                </p>
            ),
        },
        {
            title: "9. Account Suspension",
            content: (
                <p>
                    FarmTo may restrict or suspend access to an account if
                    there is a reasonable indication of misuse, fraudulent
                    activity, violation of these terms, or behavior that may
                    negatively affect the platform or other users.
                </p>
            ),
        },
        {
            title: "10. Changes to the Platform",
            content: (
                <p>
                    FarmTo may update, modify, or improve its features from
                    time to time. Platform functionality and these terms may
                    change as the project evolves.
                </p>
            ),
        },
        {
            title: "11. Limitation of Responsibility",
            content: (
                <p>
                    FarmTo is provided as an agricultural marketplace
                    platform. Users are responsible for their interactions,
                    listings, and transactions conducted through the platform.
                    FarmTo should not be used as a substitute for professional
                    legal, financial, agricultural, or other specialized
                    advice.
                </p>
            ),
        },
        {
            title: "12. Contact Us",
            content: (
                <p>
                    If you have questions about these Terms & Conditions,
                    please visit our{" "}
                    <Link
                        to="/contact"
                        className="text-green-700 font-semibold hover:text-green-800"
                    >
                        Contact Us
                    </Link>{" "}
                    page.
                </p>
            ),
        },
    ];

    return (
        <div className="w-full bg-[#FAF7F2] text-gray-800">

            {/* ================= HERO ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 text-center">

                    <p className="text-green-400 font-semibold tracking-wider uppercase mb-4">
                        FarmTo Policies
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Terms & Conditions
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        Please read these terms carefully before using the
                        FarmTo marketplace.
                    </p>

                </div>

            </section>


            {/* ================= CONTENT ================= */}
            <section className="py-14 md:py-20">

                <div className="max-w-4xl mx-auto px-6">

                    {/* Introduction */}
                    <div className="bg-white rounded-2xl border border-green-100 p-6 md:p-8 mb-8 shadow-sm">

                        <p className="text-gray-600 leading-relaxed">
                            Welcome to FarmTo. These Terms & Conditions
                            describe the general rules for using the FarmTo
                            marketplace. By creating an account or using the
                            platform, you acknowledge that you have read and
                            understood these terms.
                        </p>

                        <p className="text-sm text-gray-400 mt-5">
                            Last updated: August 2026
                        </p>

                    </div>


                    {/* Terms */}
                    <div className="space-y-5">

                        {sections.map((section) => (
                            <article
                                key={section.title}
                                className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm"
                            >

                                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                                    {section.title}
                                </h2>

                                <div className="text-gray-600 leading-relaxed">
                                    {section.content}
                                </div>

                            </article>
                        ))}

                    </div>


                    {/* Bottom navigation */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

                        <Link
                            to="/privacy"
                            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl border border-green-200 text-green-700 hover:bg-green-50 font-semibold transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/contact"
                            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition-colors"
                        >
                            Contact Us
                        </Link>

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}
            <section className="bg-gradient-to-r from-emerald-950 via-green-900 to-emerald-950 text-white">

                <div className="max-w-5xl mx-auto px-6 py-16 text-center">

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Explore FarmTo
                    </h2>

                    <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                        Discover fresh agricultural products and connect
                        with farmers through the marketplace.
                    </p>

                    <Link
                        to="/marketplace"
                        className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-white font-semibold transition-colors"
                    >
                        Explore Marketplace
                    </Link>

                </div>

            </section>

        </div>
    );
}