import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
    const sections = [
        {
            title: "1. Information We Collect",
            content: (
                <p>
                    When you use FarmTo, we may collect information that you
                    provide while creating an account, managing your profile,
                    listing products, or placing orders. This may include your
                    name, email address, contact information, and other
                    information required to provide the platform's features.
                </p>
            ),
        },
        {
            title: "2. Account Information",
            content: (
                <p>
                    Your account information is used to provide authentication
                    and account-related features. You are responsible for
                    keeping your login credentials secure and should notify
                    FarmTo if you believe your account has been accessed
                    without permission.
                </p>
            ),
        },
        {
            title: "3. Product and Marketplace Information",
            content: (
                <p>
                    Sellers may provide information about their products,
                    including product names, descriptions, quantities, prices,
                    locations, images, and other listing details. This
                    information may be displayed to other users through the
                    FarmTo marketplace.
                </p>
            ),
        },
        {
            title: "4. Order Information",
            content: (
                <p>
                    When you place an order, FarmTo may store information
                    related to the order, such as selected products, quantity,
                    order status, delivery information, and transaction-related
                    details required to manage the order.
                </p>
            ),
        },
        {
            title: "5. How We Use Information",
            content: (
                <>
                    <p className="mb-4">
                        Information collected through FarmTo may be used to:
                    </p>

                    <ul className="list-disc pl-6 space-y-2">
                        <li>Provide and maintain FarmTo services.</li>
                        <li>Manage user accounts and authentication.</li>
                        <li>Process and manage orders.</li>
                        <li>Display marketplace product listings.</li>
                        <li>Provide customer support.</li>
                        <li>Improve the functionality and user experience of the platform.</li>
                        <li>Help maintain the security of the platform.</li>
                    </ul>
                </>
            ),
        },
        {
            title: "6. Information Sharing",
            content: (
                <p>
                    FarmTo does not intend to sell personal information to
                    third parties. Certain information may be visible to other
                    users when necessary for marketplace functionality, such
                    as seller product information or information required to
                    process an order.
                </p>
            ),
        },
        {
            title: "7. Password Security",
            content: (
                <p>
                    Passwords are protected using secure password-hashing
                    practices. Users should never share their passwords with
                    others and should use the password-reset functionality if
                    they forget their credentials.
                </p>
            ),
        },
        {
            title: "8. Cookies and Local Storage",
            content: (
                <p>
                    FarmTo may use browser storage mechanisms, cookies, or
                    similar technologies where required to support
                    authentication, preferences, and application functionality.
                    These technologies help the application provide a smoother
                    user experience.
                </p>
            ),
        },
        {
            title: "9. Data Security",
            content: (
                <p>
                    FarmTo takes reasonable steps to protect information
                    stored within the application. However, no online system
                    can be guaranteed to be completely secure, and users should
                    take appropriate steps to protect their account credentials.
                </p>
            ),
        },
        {
            title: "10. User Choices",
            content: (
                <p>
                    Users may review and update certain profile information
                    through their account. If you have questions about your
                    information or require assistance with your account, you
                    can contact the FarmTo team.
                </p>
            ),
        },
        {
            title: "11. Third-Party Services",
            content: (
                <p>
                    FarmTo may use third-party services to support certain
                    application features, such as cloud storage, email
                    delivery, or payment processing. These services may process
                    information according to their own privacy policies and
                    terms.
                </p>
            ),
        },
        {
            title: "12. Children's Privacy",
            content: (
                <p>
                    FarmTo is not specifically designed for children. Users
                    should provide information only when they are legally
                    permitted to use the platform and provide such information.
                </p>
            ),
        },
        {
            title: "13. Changes to This Privacy Policy",
            content: (
                <p>
                    This Privacy Policy may be updated as FarmTo's features
                    and functionality evolve. Any significant changes should
                    be reflected on this page along with an updated date.
                </p>
            ),
        },
        {
            title: "14. Contact Us",
            content: (
                <p>
                    If you have questions about this Privacy Policy or how
                    information is handled on FarmTo, please visit our{" "}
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
                        Privacy Policy
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-green-100 leading-relaxed">
                        Learn how FarmTo handles information while providing
                        its marketplace services.
                    </p>

                </div>

            </section>


            {/* ================= CONTENT ================= */}
            <section className="py-14 md:py-20">

                <div className="max-w-4xl mx-auto px-6">

                    {/* Introduction */}
                    <div className="bg-white rounded-2xl border border-green-100 p-6 md:p-8 mb-8 shadow-sm">

                        <p className="text-gray-600 leading-relaxed">
                            At FarmTo, we value the privacy of our users. This
                            Privacy Policy explains the types of information
                            that may be collected through the FarmTo platform,
                            how that information may be used, and the choices
                            available to users.
                        </p>

                        <p className="text-sm text-gray-400 mt-5">
                            Last updated: August 2026
                        </p>

                    </div>


                    {/* Privacy Sections */}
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


                    {/* Bottom Navigation */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

                        <Link
                            to="/terms"
                            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl border border-green-200 text-green-700 hover:bg-green-50 font-semibold transition-colors"
                        >
                            Terms & Conditions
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
                        Your Journey with FarmTo Starts Here
                    </h2>

                    <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
                        Discover fresh agricultural products and connect
                        with farmers through the FarmTo marketplace.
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