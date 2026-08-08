import { CartIcon, ZapIcon } from "lucide-animated";
import { addToCart } from "../api/cartApi";
import { useToast } from "../context/ToastContext";



export default function PurchaseButton() {

    const { showToast } = useToast();
    const handleAddToCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            await addToCart(product._id, 1);
            showToast("Product added to cart 🛒");
        } catch (error) {
            showToast(
                error.response?.data?.message ||
                "Failed to add product"
            );
        }
    };


    return (
        <div className="flex flex-col sm:flex-row gap-4 mt-10 mb-10">
            <button 
            onClick={handleAddToCart}
            className="
            flex justify-center items-center w-full sm:w-1/2 h-14 rounded-xl
                text-white
                font-semibold
                bg-green-600
                hover:bg-green-700 
                transition-all
                duration-300">
                <CartIcon />&nbsp;Add to Cart
            </button>

            <button className="
            flex items-center justify-center gap-2
                w-full sm:w-1/2
                h-14
                rounded-xl
                border-2
                border-green-600
                font-semibold
                text-green-700
                hover:bg-green-50
                shadow-lg
                transition-all
                duration-300">
                <ZapIcon /> Buy Now
            </button>
        </div>
    );
}