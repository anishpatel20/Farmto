import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { cancelOrder, getOrderById } from "../../api/orderApi";

const OrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancelling, setCancelling] = useState(false);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                setLoading(true);

                const response = await getOrderById(id);

                setOrder(response.order);
            } catch (error) {
                console.error("Failed to fetch order:", error);

                setError(
                    error.response?.data?.message ||
                    "Failed to load order details"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);


    // Cancel order
    const handleCancelOrder = async () => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        try {
            setCancelling(true);

            const response = await cancelOrder(id);

            setOrder(response.order);
        } catch (error) {
            console.error("Failed to cancel order:", error);

            setError(
                error.response?.data?.message ||
                "Failed to cancel order"
            );
        } finally {
            setCancelling(false);
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">
                    Loading order details...
                </p>
            </div>
        );
    }

    // Error
    if (error || !order) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <p className="text-red-500 mb-4">
                        {error || "Order not found"}
                    </p>

                    <Link
                        to="/orders"
                        className="inline-block px-5 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
                    >
                        Back to Orders
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAF7F2] px-4 py-8 md:px-8">
            <div className="max-w-5xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => navigate("/orders")}
                    className="mb-6 text-green-700 hover:text-green-800 font-medium"
                >
                    ← Back to Orders
                </button>

                {/* Header */}
                <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6 mb-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                        <div>
                            <p className="text-sm text-gray-500">
                                Order ID
                            </p>

                            <h1 className="text-xl md:text-2xl font-bold text-gray-800 break-all">
                                #{order._id}
                            </h1>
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
                                    month: "long",
                                    year: "numeric",
                                })}
                            </p>
                        </div>

                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                    {/* Products */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-5 md:p-6">

                        <h2 className="text-lg font-semibold text-gray-800 mb-5">
                            Ordered Products
                        </h2>

                        <div className="space-y-4">

                            {order.items.map((item) => (
                                <div
                                    key={item._id}
                                    className="flex justify-between gap-4 border-b pb-4 last:border-b-0 last:pb-0"
                                >
                                    <div>
                                        <h3 className="font-medium text-gray-800">
                                            {item.productName}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                            ₹{item.price.toFixed(2)} ×{" "}
                                            {item.quantity}
                                        </p>
                                    </div>

                                    <p className="font-semibold text-gray-800">
                                        ₹
                                        {(
                                            item.price *
                                            item.quantity
                                        ).toFixed(2)}
                                    </p>
                                </div>
                            ))}

                        </div>

                        {/* Order Summary */}
                        <div className="border-t mt-6 pt-5 space-y-3">

                            {/* Subtotal */}
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>
                                    ₹{order.subtotal.toLocaleString("en-IN")}
                                </span>
                            </div>

                            {/* Delivery */}
                            <div className="flex justify-between text-gray-600">
                                <span>Delivery Fee</span>
                                <span>
                                    ₹{order.deliveryFee.toLocaleString("en-IN")}
                                </span>
                            </div>

                            {/* GST */}
                            <div className="flex justify-between text-gray-600">
                                <span>GST (5%)</span>
                                <span>
                                    ₹{order.tax.toLocaleString("en-IN")}
                                </span>
                            </div>

                            {/* Total */}
                            <div className="border-t pt-4 flex justify-between items-center">
                                <span className="font-semibold text-gray-800">
                                    Total Amount
                                </span>

                                <span className="text-xl font-bold text-green-700">
                                    ₹{order.totalAmount.toLocaleString("en-IN")}
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* Order Information */}
                    <div className="space-y-5">

                        {/* Status */}
                        <div className="bg-white rounded-2xl shadow-sm p-5">
                            <h2 className="font-semibold text-gray-800 mb-4">
                                Order Status
                            </h2>

                            <span
                                className={`inline-block px-4 py-2 rounded-full text-sm font-medium
                                    ${order.status === "Pending"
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
                        </div>

                        {/* Delivery Address */}
                        <div className="bg-white rounded-2xl shadow-sm p-5">
                            
                            <h2 className="font-semibold text-gray-800 mb-4">
                                Delivery Address
                            </h2>

                            <p className="text-gray-600 leading-6">
                                {order.deliveryAddress.address}
                                <br />
                                {order.deliveryAddress.city},{" "}
                                {order.deliveryAddress.state}
                                <br />
                                PIN: {order.deliveryAddress.pincode}
                            </p>
                        </div>

                        {/* Cancel */}
                        {order.status === "Pending" && (
                            <div className="bg-white rounded-2xl shadow-sm p-5">
                                <button
                                    onClick={handleCancelOrder}
                                    disabled={cancelling}
                                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {cancelling
                                        ? "Cancelling..."
                                        : "Cancel Order"}
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;