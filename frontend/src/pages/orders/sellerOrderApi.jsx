import { useEffect, useState } from "react";
import {
    getSellerOrders,
    updateOrderStatus,
} from "../../api/sellerOrderApi";

const SellerOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingOrder, setUpdatingOrder] = useState(null);

    // Fetch seller orders
    const fetchSellerOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getSellerOrders();

            setOrders(response.orders || []);
        } catch (error) {
            console.error("Failed to fetch seller orders:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load seller orders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSellerOrders();
    }, []);

    // Update order status
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setUpdatingOrder(orderId);

            const response = await updateOrderStatus(
                orderId,
                newStatus
            );

            // Update only the changed order
            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order._id === orderId
                        ? {
                            ...order,
                            status: response.order.status,
                        }
                        : order
                )
            );
        } catch (error) {
            console.error(
                "Failed to update order status:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to update order status"
            );
        } finally {
            setUpdatingOrder(null);
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600 text-lg">
                    Loading orders...
                </p>
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <p className="text-red-500 mb-4">
                        {error}
                    </p>

                    <button
                        onClick={fetchSellerOrders}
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

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Seller Orders
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage orders for your products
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

                        <p className="text-gray-500 mt-2">
                            Orders for your products will appear here.
                        </p>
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

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Buyer
                                        </p>

                                        <p className="font-medium text-gray-800">
                                            {order.buyer?.fullName ||
                                                "Unknown Buyer"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Ordered on
                                        </p>

                                        <p className="text-gray-700">
                                            {new Date(
                                                order.createdAt
                                            ).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                }
                                            )}
                                        </p>
                                    </div>

                                </div>

                                {/* Products */}
                                <div className="py-5 space-y-4">

                                    {order.items.map((item) => (
                                        <div
                                            key={item._id}
                                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-4 last:border-b-0 last:pb-0"
                                        >
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    {item.productName}
                                                </p>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    Quantity:{" "}
                                                    {item.quantity}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    Price: ₹
                                                    {item.price.toLocaleString(
                                                        "en-IN"
                                                    )}
                                                </p>
                                            </div>

                                            <p className="font-semibold text-gray-800">
                                                ₹
                                                {(
                                                    item.price *
                                                    item.quantity
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}
                                            </p>
                                        </div>
                                    ))}

                                </div>

                                {/* Footer */}
                                <div className="border-t pt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Total Amount
                                        </p>

                                        <p className="text-xl font-bold text-green-700">
                                            ₹
                                            {order.totalAmount.toLocaleString(
                                                "en-IN"
                                            )}
                                        </p>
                                    </div>

                                    {/* Status */}
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">

                                        <span className="text-sm font-medium text-gray-600">
                                            Update Status:
                                        </span>

                                        <select
                                            value={order.status}
                                            disabled={
                                                updatingOrder ===
                                                order._id ||
                                                order.status ===
                                                "Cancelled"
                                            }
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order._id,
                                                    e.target.value
                                                )
                                            }
                                            className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                                        >
                                            <option value="Pending">
                                                Pending
                                            </option>

                                            <option value="Confirmed">
                                                Confirmed
                                            </option>

                                            <option value="Shipped">
                                                Shipped
                                            </option>

                                            <option value="Delivered">
                                                Delivered
                                            </option>

                                            {order.status ===
                                                "Cancelled" && (
                                                    <option value="Cancelled">
                                                        Cancelled
                                                    </option>
                                                )}
                                        </select>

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

export default SellerOrders;