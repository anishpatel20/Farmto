import api from "./axios";

// Place a new order
export const createOrder = async () => {
    const response = await api.post("/orders");
    return response.data;
};

// Get logged-in user's orders
export const getMyOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

// Get single order
export const getOrderById = async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
};

// Cancel order
export const cancelOrder = async (orderId) => {
    const response = await api.patch(`/orders/${orderId}/cancel`);
    return response.data;
};