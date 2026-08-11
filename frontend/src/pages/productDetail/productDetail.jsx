import { useParams } from "react-router-dom";
import ProductBages from "../../components/productBadges";
import { MapPinIcon, CircleCheckIcon, SyringeIcon, AtomIcon, ShieldCheckIcon, CartIcon, ZapIcon } from "lucide-animated";
import QuantitySelector from "../../components/QuantitySelector";
import PurchaseButton from "../../components/purchaseButton";
import { useState, useEffect } from "react";
import { getFreshProductById } from "../../api/freshProductApi";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { useCart } from "../../context/CartContext";



export default function ProductDetail() {
    const { id } = useParams();
    const { user } = useAuth();
    const { showToast } = useToast();
    const {addToCart} = useCart();

    

    // Products from backens
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getFreshProductById(id);
                setProduct(data.product);
                setQuantity(data.product.minimumOrder || 1); // set once product arrives

            }
            catch (error) {
                console.log(error);
                setError(
                    "Unable to load products"
                );
            }
            finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // console.log(user._id);

    const handleAddToCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            await addToCart(product._id, quantity);
            showToast("Product added to cart 🛒");
        } catch (error) {
            showToast(
                error.response?.data?.message ||
                "Failed to add product"
            );
        }
    };




    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 pb-5">
            <div className="lg:col-span-6 px-4 sm:px-10 py-10 flex items-center justify-center">
                {product && (
                    <img src={product.images?.[0]?.url} alt={product.productName} className="w-full max-w-150 h-auto max-h-100 object-cover rounded-4xl shadow-2xl shadow-black transition-transform duration-300 hover:scale-105" />
                )}
            </div>

            <div className="lg:col-span-6 px-4 sm:px-0 mt-10">
                <div className="mb-5">
                    <ProductBages icon={MapPinIcon} text="Farm items" />
                </div>

                {loading &&
                    <p>
                        Loading products...
                    </p>
                }

                {error &&
                    <p className="text-red-600">
                        {error}
                    </p>
                }



                {(product != null) ?
                    (<div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{product.productName}</h1>
                        <div className="flex flex-wrap mt-2 gap-y-1">
                            <span className="flex mr-8">
                                <p>By</p>
                                &nbsp;
                                <p className="font-bold">{product.owner.fullName}  Farms</p>
                                &nbsp;
                            </span>
                            <span><MapPinIcon className="mr-1" size={22} /></span>
                            <span className="flex text-gray-500">
                                <p className="">{product.city}</p>
                                <p>,</p>
                                <p >{product.state}</p>
                            </span>
                        </div>

                        <div className="flex items-end gap-1 mt-10">
                            <p className="text-green-600 font-semibold text-2xl">
                                &#8377;{Number(product.price).toFixed(2)}
                            </p>
                            <p className="font-bold text-xl">/Kg</p>
                        </div>
                        <p className="m-2 text-gray-700 w-full sm:w-[80%] lg:w-[60%]">{product.description}</p>
                    </div>
                    )
                    : (
                        <p>Product not found</p>
                    )}



                <div className="flex flex-wrap gap-4 mt-7">
                    <ProductBages icon={CircleCheckIcon} text="100% Natural" />
                    <ProductBages icon={SyringeIcon} text="Chemical Free" />
                    <ProductBages icon={AtomIcon} text="Pesticide Free" />
                    <ProductBages icon={ShieldCheckIcon} text="Farm Fresh" />
                </div>

                {product && (
                    <div className="flex flex wrap mt-3 text-lg">
                        <p className="mr-2">Available Quantity:</p>
                        <p className="font-semibold text-green-600">{product.quantity}</p>
                    </div>
                )}
                
                {user && product && user._id !== product.owner?._id && (
                    <>
                        <QuantitySelector
                            quantity={quantity}
                            setQuantity={setQuantity}
                        />
                
                        <div className="flex flex-col sm:flex-row gap-4 mt-10 mb-10">
                            <button
                                onClick={handleAddToCart}
                                className="flex justify-center items-center w-full sm:w-1/2 h-14 rounded-xl text-white font-semibold bg-green-600 hover:bg-green-700 transition-all duration-300">
                                <CartIcon />&nbsp;Add to Cart
                            </button>

                            <button className="flex items-center justify-center gap-2 w-full sm:w-1/2 h-14 rounded-xl border-2 border-green-600 font-semibold text-green-700 hover:bg-green-50 shadow-lg transition-all duration-300">
                                <ZapIcon /> Buy Now
                            </button>
                        </div>


                    </>
                )}
            </div>

        </div>
    );
}