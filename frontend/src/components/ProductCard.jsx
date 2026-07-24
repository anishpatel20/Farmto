import { MapPinIcon } from "lucide-animated";
export default function ProductCard({ product }) {
    // console.log(product);
    const { images, productName, price, city, state, description } = product;

    return (
        <div className="w-80 h-140 mt-5 border border-gray-300 rounded-lg  ml-5 flex flex-col justify-between hover:shadow-2xl transition-shadow shadow-green-700 duration-300 transition-transform duration-300 hover:scale-105">

            <img src={images[0].url} alt={productName} className="w-full min-h-60 object-cover rounded-t-lg" />

            <div  className="p-4 flex flex-col justify-between h-full">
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

                <div className="p-2">
                    <button type="button" className="bg-green-500 w-full text-white py-2 px-4 rounded-lg hover:bg-green-600 mb-5">
                        🛒Add to Cart
                    </button>

                </div>
            </div>
        </div>
    );
}
