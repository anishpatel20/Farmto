import { useParams } from "react-router-dom";
import ProductBages from "../../components/productBadges";
import { MapPinIcon, CircleCheckIcon, SyringeIcon, AtomIcon, ShieldCheckIcon } from "lucide-animated";
import QuantitySelector from "../../components/QuantitySelector";
import PurchaseButton from "../../components/purchaseButton";
import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";




export default function ProductDetail() {
    const { id } = useParams();
    const { user } = useAuth();

    // Products from backens
    const [wasteProduct, setwasteProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get(
                    `/waste/${id}`
                );
                // console.log(response);
                setwasteProduct(
                    response.data.waste
                );
                setQuantity(response.data.waste.minimumOrder || 1); // set once product arrives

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



    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 pb-10">
            <div className="lg:col-span-6 px-4 sm:px-10 py-10 flex items-center justify-center">
                {wasteProduct && (
                    <img src={wasteProduct.images?.[0]?.url} alt={wasteProduct.WasteName} className="w-full max-w-150 h-auto max-h-100 object-cover rounded-4xl shadow-2xl shadow-black transition-transform duration-300 hover:scale-105" />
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



                {(wasteProduct != null) ?
                    (<div>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{wasteProduct.WasteName}</h1>
                        <div className="flex flex-wrap mt-2 gap-y-1">
                            <span className="flex mr-8">
                                <p>By</p>
                                &nbsp;
                                <p className="font-bold">{wasteProduct.owner.fullName}  Farms</p>
                                &nbsp;
                            </span>
                            <span><MapPinIcon className="mr-1" size={22} /></span>
                            <span className="flex text-gray-500">
                                <p className="">{wasteProduct.city}</p>
                                <p>,</p>
                                <p >{wasteProduct.state}</p>
                            </span>
                        </div>

                        <div className="flex items-end gap-1 mt-10">
                            <p className="text-green-600 font-semibold text-2xl">
                                &#8377;{Number(wasteProduct.price).toFixed(2)}
                            </p>
                            <p className="font-bold text-xl">/Kg</p>
                        </div>
                        <p className="m-2 text-gray-700 w-full sm:w-[80%] lg:w-[60%]">{wasteProduct.description}</p>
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

                {user && wasteProduct && user._id !== wasteProduct.owner._id && (
                    <>
                        <QuantitySelector
                            quantity={quantity}
                            setQuantity={setQuantity}
                        />

                        <PurchaseButton />
                    </>
                )}
            </div>

        </div>
    );
}