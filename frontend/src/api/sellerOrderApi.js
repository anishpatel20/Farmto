import api from "./axios";

// Get orders related to seller's products
export const getSellerOrders = async () => {
    const response = await api.get("/orders/seller");
    return response.data;
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
    const response = await api.patch(
        `/orders/seller/${orderId}/status`,
        { status }
    );

    return response.data;
};