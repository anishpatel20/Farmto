import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../../api/orderApi";

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                
                const response = await getMyOrders();

                setOrders(response.orders || []);
            } catch (error) {
                console.error("Failed to fetch orders:", error);

                setError(
                    error.response?.data?.message ||
                    "Failed to load your orders"
                );
            } finally {
                setLoading(false);
            }
        };
        
        fetchOrders();
    }, []);

    // Loading
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading your orders...</p>
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <p className="text-red-500 mb-4">{error}</p>

                    <button
                        onClick={() => window.location.reload()}
                        className="px-5 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAF7F2] px-4 py-8 md:px-8">
            <div className="max-w-6xl mx-auto">

                {/* Page Header */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-1">
                        View and manage your recent orders
                    </p>
                </div>

                {/* No Orders */}
                {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
                        <div className="text-5xl mb-4">
                            📦
                        </div>

                        <h2 className="text-xl font-semibold text-gray-800">
                            No orders yet
                        </h2>

                        <p className="text-gray-500 mt-2 mb-6">
                            You haven't placed any orders yet.
                        </p>

                        <Link
                            to="/marketplace"
                            className="inline-block px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
                        >
                            Browse Marketplace
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-5">

                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-white rounded-2xl shadow-sm p-5 md:p-6"
                            >

                                {/* Order Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-4">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order ID
                                        </p>

                                        <p className="font-semibold text-gray-800 break-all">
                                            #{order._id}
                                        </p>
                                    </div>

                                    <div className="text-left sm:text-right">
                                        <p className="text-sm text-gray-500">
                                            Ordered on
                                        </p>

                                        <p className="text-gray-700">
                                            {new Date(
                                                order.createdAt
                                            ).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>

                                </div>

                                {/* Products */}
                                <div className="py-4 space-y-3">

                                    {order.items.map((item) => (
                                        <div
                                            key={item._id}
                                            className="flex items-center justify-between gap-4"
                                        >
                                            <div>
                                                <p className="font-medium text-gray-800">
                                                    {item.productName}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-medium text-gray-800">
                                                ₹
                                                {(
                                                    item.price *
                                                    item.quantity
                                                ).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}

                                </div>

                                {/* Footer */}
                                <div className="border-t pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Total Amount
                                        </p>

                                        <p className="text-lg font-bold text-green-700">
                                            ₹{order.totalAmount.toFixed(2)}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium
                                                ${
                                                    order.status === "Pending"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : order.status === "Confirmed"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : order.status === "Shipped"
                                                        ? "bg-purple-100 text-purple-700"
                                                        : order.status === "Delivered"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {order.status}
                                        </span>

                                        <Link
                                            to={`/orders/${order._id}`}
                                            className="px-4 py-2 border border-green-700 text-green-700 rounded-lg hover:bg-green-50 transition"
                                        >
                                            View Details
                                        </Link>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
};

export default MyOrders;