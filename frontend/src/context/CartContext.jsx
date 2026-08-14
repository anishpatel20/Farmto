import { useAuth } from "../context/AuthContext";
import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";
import {
    getCart,
    addToCart as addCartApi,
    removeFromCart as removeCartApi,
    updateCartQuantity as updateQuantityApi
} from "../api/cartApi";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cartlength, setcartlength] = useState(0);



    // Load cart from backend
    const loadCart = async () => {
        try {
            const response = await getCart();
            setCart(response.cart?.items || []);
            setcartlength(response.cart?.items?.length || 0);
        }
        catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
        }

    };

    useEffect(() => {
        if (user) {
            loadCart();
        } else {
            setCart([]);
            setLoading(false);
        }
    }, [user,]);

    // Add Product
    const addToCart = async (productId, quantity = 1) => {

        const response = await addCartApi(productId, quantity);
        await loadCart();
    };

    // Remove Product
    const removeItem = async (productId) => {
        const response = await removeCartApi(productId);
        showToast("Product removed from cart",)
        await loadCart();

    };

    // Update Quantity
    const updateQuantity = async (productId, quantity) => {

        const response = await updateQuantityApi(
            productId,
            quantity
        );

        await loadCart();

    };


    // Total Price (guard against missing product or quantity)
    const subtotal = cart.reduce(
        (total, item) =>
            total + (item?.product?.price || 0) * (item?.quantity || 0),
        0
    );

    // Delivery Charge
    const deliveryFee = subtotal > 0 ? 50 : 0;

    // GST (5%)
    const tax = Math.round(subtotal * 0.05);

    // Grand Total
    const total = subtotal + deliveryFee + tax;

    return (

        <CartContext.Provider
            value={{
                cart,
                loading,
                cartlength,
                subtotal,
                deliveryFee,
                tax,
                total,
                loadCart,
                addToCart,
                removeItem,
                updateQuantity
            }}
        >

            {children}

        </CartContext.Provider>

    );

};

export const useCart = () => useContext(CartContext);