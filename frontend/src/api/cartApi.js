import api from "./axios";

// Add Product
export const addToCart = async (productId, quantity = 1) => {

    const response = await api.post(
        `/cart/add/${productId}`,
        { quantity }
    );

    return response.data;
};

// Get Cart
export const getCart = async () => {

    const response = await api.get("/cart");

    return response.data;
};

// Update Quantity
export const updateCartQuantity = async (productId, quantity) => {

    const response = await api.put(
        `/cart/update/${productId}`,
        { quantity }
    );

    return response.data;
};

// Remove Product
export const removeFromCart = async (productId) => {

    const response = await api.delete(
        `/cart/remove/${productId}`
    );

    return response.data;
};