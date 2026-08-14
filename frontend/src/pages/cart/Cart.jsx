import { useEffect, useState } from "react";
import { CartIcon, DeleteIcon, HeartIcon } from "lucide-animated";
import { getCart } from "../../api/cartApi";
import { Link, useNavigate } from "react-router-dom";
import QuantitySelector from "../../components/QuantitySelector";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

import { createOrder } from "../../api/orderApi";


export default function Cart() {

    const { user } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const { removeItem, updateQuantity, subtotal, deliveryFee, tax, total } = useCart();

    // State for placing order
    const [placingOrder, setPlacingOrder] = useState(false);
    const [orderError, setOrderError] = useState("");

    useEffect(() => {
        loadCart();
    }, [removeItem, updateQuantity, user]);


    // Load cart items getCart() from backend and set to cart state
    const loadCart = async () => {
        try {
            const response = await getCart();
            setCart(response.cart?.items || []);
        }
        catch (error) {
            console.log(error);
            setCart([]);
        } finally {
            setLoading(false);
        }
    };



    // Place order
    const handlePlaceOrder = async () => {
        try {
            setPlacingOrder(true);
            setOrderError("");

            const response = await createOrder();
            console.log("Order placed:", response);

            // Reload cart after order is created
            await loadCart();

            showToast("Order placed successfully!", "success");

            navigate("/orders");


        } catch (error) {
            console.error("Failed to place order:", error);
            setOrderError(
                error.response?.data?.message ||
                "Failed to place order"
            );
        } finally {
            setPlacingOrder(false);
        }
    };


    if (loading) {
        return (
        <div className="col-span-full flex justify-center items-center py-10">
            <div className="w-25 h-25 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        </div>);
    }


    //  console.log(cart)


    return (
        <div className="">
            <title>Cart</title>
            {cart.length > 0 && (
            <div className="p-7">

                <h1 className="text-3xl font-bold flex gap-2">
                    <CartIcon size={40} /> Shopping Cart
                </h1>

                <p className="text-gray-500 mt-1">
                    {cart.length} Items in your cart
                </p>

            </div>)}



            <div className="max-w-7xl mx-auto px-5 py-2">

                {cart.length !== 0 ?
                    <div className="grid lg:grid-cols-3 gap-8  ">
                        {/* Left */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-2xl shadow-black p-5 gap-5 mb-5">
                                <h1 className="text-4xl font-bold mb-4 text-green-700">Products</h1>

                                {cart.length === 0 ? (<p>Your cart is empty.</p>)
                                    : (cart.map((item) => (
                                        <div key={item.product._id} className="my-5 border-2 border-gray-300 p-3 rounded-2xl flex flex-col sm:flex-row gap-5">

                                            <img src={item.product.images[0].url} className="w-full sm:w-36 h-36 rounded-xl object-cover" />
                                            <div className="w-full">
                                                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10 justify-between">
                                                    <div className="">
                                                        <h2 className="text-xl font-semibold">
                                                            {item.product.productName}
                                                        </h2>

                                                        <p className="text-gray-500">

                                                            {item.product.category}
                                                        </p>

                                                        <p className="mt-2">
                                                            Seller: {item.product.owner.fullName}
                                                        </p>

                                                        <p className="mt-2 text-lg font-bold text-green-700">
                                                            ₹{item.product.price}
                                                        </p>

                                                    </div>

                                                    <div className="flex items-center justify-center gap-3 mt-5 rounded-xl p-2 border-1 ">
                                                        <button
                                                            onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                                            className=" h-9 w-9   hover:bg-green-100 rounded-3xl "
                                                            disabled={item.quantity <= item.product.minimumOrder}
                                                        >
                                                            -
                                                        </button>

                                                        <span className="font-bold">
                                                            {item.quantity}
                                                        </span>

                                                        <button
                                                            onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                            disabled={item.quantity >= item.product.quantity}
                                                            className="w-9 h-9 hover:bg-green-100 rounded-3xl">
                                                            +
                                                        </button>
                                                    </div>

                                                </div>


                                                <div className="flex items-center gap-5 text-sm mt-2">
                                                    <button
                                                        onClick={() => removeItem(item.product._id)}
                                                        className="flex items-center gap-2  text-red-600 "
                                                    >
                                                        <DeleteIcon size={18} />
                                                        Remove
                                                    </button>

                                                    <button
                                                        className="flex items-center gap-2 text-gray-500 "
                                                    >
                                                        <HeartIcon size={18} />
                                                        Move To Wishlist
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                    )))}
                            </div>
                        </div>


                        {/* Order Summary  */}
                        <div className="">
                            <div className="bg-white shadow-2xl shadow-black rounded-2xl p-6 sticky top-24">
                                <h1 className="text-2xl font-bold mb-4">Order Summary</h1>

                                <div className="flex justify-between mb-3">
                                    <span>Items</span>
                                    <span>{cart.length}</span>
                                </div>

                                <div className="flex justify-between mb-3">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                                </div>

                                <div className="flex justify-between mb-3">
                                    <span>Delivery</span>
                                    <span>₹{deliveryFee.toLocaleString("en-IN")}</span>
                                </div>

                                <div className="flex justify-between mb-3">
                                    <span>GST (5%)</span>
                                    <span>₹{tax.toLocaleString("en-IN")}</span>
                                </div>

                                <hr className="mb-3" />

                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total</span>
                                    <span className="text-green-700">₹{total.toLocaleString("en-IN")}</span>
                                </div>

                                <button
                                    onClick={handlePlaceOrder}
                                    disabled={placingOrder}
                                    className="w-full mt-5 rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {placingOrder ? "Placing Order..." : "Proceed To Checkout"}
                                </button>
                            </div>

                        </div>

                    </div>
                    :
                    <div className="py-24 text-center">

                        <div className="mt-5 text-3xl font-bold flex justify-center items-center gap-3">
                            <CartIcon size={50} />
                            <p>
                                Your Cart is Empty
                            </p>

                        </div>

                        <p className="mt-2 text-gray-500">
                            Browse fresh products and add them to your cart.
                        </p>

                        <Link to="/marketplace">
                            <button className="mt-8 rounded-xl bg-green-600 px-8 py-3 text-white">
                                Browse Products
                            </button>
                        </Link>
                    </div>
                }

            </div>
            {orderError && (
                <p className="mt-3 text-sm text-red-600 text-center">
                    {orderError}
                </p>
            )}
        </div>
    );

}