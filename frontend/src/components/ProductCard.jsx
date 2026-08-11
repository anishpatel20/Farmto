import { MapPinIcon, HeartIcon } from "lucide-animated";
import { addToWishlist, removeFromWishlist } from "../api/wishlistApi";
import { useToast } from "../context/ToastContext";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, isWishlisted: initialWishlisted }) {
    const { showToast } = useToast();
    const { user , loading: authLoading } = useAuth();
    const { addToCart } = useCart();

    // console.log(product);
    const { images, productName, price, city, state, description } = product;
    const [isWishlisted, setIsWishlisted] = useState(initialWishlisted);

    useEffect(() => {
        setIsWishlisted(initialWishlisted);
    }, [initialWishlisted]);

    const isOwner = user?._id && product?.owner?._id ? user._id === product.owner._id : false;
    const handleWishlist = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            if (isWishlisted) {

                // remove wishlist
                await removeFromWishlist(product?._id);

                setIsWishlisted(false);

                showToast(
                    "Removed from wishlist"
                );
            }

            else {
                // add wishlist
                await addToWishlist(product?._id);
                setIsWishlisted(true);
                showToast(
                    "Added to wishlist ❤️"
                );
            }
        }
        catch (error) {
            showToast(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }

    };



    const handleAddToCart = async () => {

        try {
            await addToCart(product?._id, product.minimumOrder);
            showToast("Product added to cart 🛒");
        }
        catch (error) {
            showToast(
                error.response?.data?.message ||
                "Failed to add product"
            );
        }
    };

    return (
        <div className="relative w-full max-w-80 h-140 mt-5 border border-gray-300 rounded-lg mx-auto sm:ml-5 flex flex-col justify-between hover:shadow-2xl transition-shadow shadow-green-700 duration-300 transition-transform duration-300 hover:scale-105">
            <img src={images[0].url} alt={productName} className="w-full min-h-60 object-cover rounded-t-lg" />
            {user && product && !isOwner && (
                <button
                    onClick={handleWishlist}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow"
                >
                    <HeartIcon size={22} className={isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"} />
                </button>
            )};


            <div className="p-4 flex flex-col justify-between h-full">
                <h3 className="text-lg font-bold">{productName}</h3>
                <div className="text-gray-600 overflow-y-auto ">{description}</div>

                {/* toFixed(2) use for , after point only two point show */}
                <div className="flex items-center py-2 text-lg">
                    <span className="text-green-600 font-semibold">&#8377;{Number(price).toFixed(2)}</span>
                    <span>/Kg</span>
                </div>

                <div className="flex items-center text-gray-500 text-sm gap-1">
                    <MapPinIcon className="inline-block " />
                    <span>{city}, {state}</span>
                </div>


                {product && product.status === "available" ?
                    <div className="p-2">
                        <button type="button" onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (!user) {
                                showToast("Please login first");
                            } else if (user?._id === product?.owner._id) {
                                showToast("Owner of this product is you!!!");
                            } else {
                                handleAddToCart();
                            }
                        }}
                            className="bg-green-500 w-full text-white py-2 px-4 rounded-lg hover:bg-green-600 mb-5"
                        >
                            🛒Add to Cart
                        </button>
                    </div>
                    :
                    <div className="p-2">
                        <button type="button"
                            className="text-red-500 w-full text-white py-2 px-4 rounded-lg hover:bg-green-600 mb-5"
                            onClick={() => showToast("When product is availabe you have been notified")}
                        >
                            Sold out
                        </button>
                    </div>
                }


            </div>
        </div>
    );
}