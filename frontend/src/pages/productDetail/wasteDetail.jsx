import { useParams } from "react-router-dom";
import ProductBages from "../../components/productBadges";
import { MapPinIcon, CircleCheckIcon, SyringeIcon, AtomIcon, ShieldCheckIcon,SmileIcon } from "lucide-animated";
import QuantitySelector from "../../components/QuantitySelector";
import PurchaseButton from "../../components/purchaseButton";
import { useState } from "react";

import { wasteProducts } from "../../data/waste";



export default function WasteDetail() {
    const { id } = useParams();
    const product = wasteProducts.find((product) => product.id === parseInt(id));
    const [quantity, setQuantity] = useState(1);
    // console.log(product);
    return (
        <div className="grid grid-cols-12">
            <div className="col-span-6 px-10 py-10 flex items-center justify-center">
                <img src={product.image} alt={product.title} className="h-100 w-150 object-cover rounded-4xl shadow-2xl shadow-black hover:h-101 hover:w-151" />
            </div>

            <div className="col-span-6 mt-10">
                <div className="mb-5">
                    <ProductBages icon={MapPinIcon} text="Farm items" />
                </div>

                {product ?
                    (<div>
                        <h1 className="text-4xl font-bold">{product.title}</h1>

                        <div className="flex mt-2">
                            <span className="flex mr-8">
                                <p>By</p>
                                &nbsp;
                                <p className="font-bold">Green Valley Farms</p>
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
                                &#8377;{product.price.toFixed(2)}
                            </p>
                            <p className="font-bold text-xl">/Kg</p>
                        </div>
                        <p className="m-2 text-gray-700 w-[60%]">{product.description}</p>

                    </div>
                    )
                    : (
                        <p>Product not found</p>
                    )}

               

                 <div className="flex gap-4 mt-7">
                                    <ProductBages icon={CircleCheckIcon} text="100% Organic" />
                                    <ProductBages icon={SmileIcon} text="Animals Feeds" />
                                    <ProductBages icon={AtomIcon} text="Chemical Free" />
                                    <ProductBages icon={ShieldCheckIcon} text="Biogas Friendly" />
                                </div>
                <QuantitySelector
                    quantity={quantity}
                    setQuantity={setQuantity}
                />

                <PurchaseButton />
            </div>
        </div>
    );
}
