import { useEffect, useState } from "react";
import { CartIcon, DeleteIcon, HeartIcon } from "lucide-animated";
import { getCart } from "../../api/cartApi";
import { Link } from "react-router-dom";
import QuantitySelector from "../../components/QuantitySelector";
import { useCart } from "../../context/CartContext";


export default function Cart() {

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const { removeItem, updateQuantity, subtotal, deliveryFee, tax, total } = useCart();





    useEffect(() => {
        loadCart();
    }, [removeItem, updateQuantity]);

    const loadCart = async () => {
        try {
            const response = await getCart();
            setCart(response.cart?.items || []);
        } catch (error) {

            console.log(error);

        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <h1 className="p-10">Loading...</h1>;
    }


    //  console.log(cart)


    return (
        <div>
            <div className="p-7">

                <h1 className="text-3xl font-bold flex gap-2">
                    <CartIcon size={40} /> Shopping Cart
                </h1>

                <p className="text-gray-500 mt-1">
                    {cart.length} Items in your cart
                </p>

            </div>



            <div className="max-w-7xl mx-auto px-5 py-2">

                {cart.length !== 0 ?
                    <div className="grid lg:grid-cols-3 gap-8  ">
                        {/* Left */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-2xl shadow-black p-5 gap-5 mb-5">
                                <h1 className="text-4xl font-bold mb-4 text-green-700">Products</h1>

                                {cart.length === 0 ? (<p>Your cart is empty.</p>)
                                    : (cart.map((item) => (
                                        <div key={item.product._id} className="my-2 border-2 border-gray-300 p-3 rounded-2xl flex gap-5">

                                            <img src={item.product.images[0].url} className="w-36 h-36 rounded-xl object-cover" />
                                            <div>
                                                <div className="flex items-center gap-25">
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

                                <button className="w-full mt-5 rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700">
                                    Proceed To Checkout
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
        </div>
    );



    // return (

    //     <div className="max-w-6xl mx-auto p-6">
    //         <h1 className="text-3xl font-bold mb-6">
    //             My Cart 🛒
    //         </h1>

    //         {cart.length === 0 ? (<p>Your cart is empty.</p>)
    //             : (cart.map((item) => (
    //                         <div key={item.product._id} className=" border rounded-xl p-4 mb-4 flex gap-4 items-center">
    //                             <img src={item.product.images?.[0]?.url} alt={item.product.productName} className="w-28 h-28 rounded-lg object-cover"/>

    //                             <div className="flex-1">
    //                                 <h2 className="font-bold text-xl">
    //                                     {item.product.productName}
    //                                 </h2>

    //                                 <p>
    //                                     ₹{item.product.price}
    //                                 </p>

    //                                 <p>
    //                                     Quantity: {item.quantity}
    //                                 </p>

    //                             </div>

    //                         </div>

    //                     ))
    //                 )
    //         }

    //     </div>

    // );

}