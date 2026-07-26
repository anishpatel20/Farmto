import api from "./axios";


// Add product to wishlist
export const addToWishlist = async(productId)=>{

    const response = await api.post(
        `/wishlist/add/${productId}`
    );

    return response.data;

};



// Get wishlist
export const getWishlist = async()=>{
    const response = await api.get(
        "/wishlist"
    );

    return response.data;

};


// Remove product
export const removeFromWishlist = async(productId)=>{
    const response = await api.delete(
        `/wishlist/remove/${productId}`
    );

    return response.data;

};