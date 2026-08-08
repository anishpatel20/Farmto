import api from "./axios";


// Get all fresh products (marketplace, supports filter/sort params)
export const getFreshProducts = async (params = {}) => {

    const response = await api.get(
        "/fresh-products",
        { params }
    );

    return response.data;

};


// Get single fresh product by id (product detail page)
export const getFreshProductById = async (id) => {

    const response = await api.get(
        `/fresh-products/${id}`
    );

    return response.data;

};


// Get logged-in seller's own fresh products
export const getMyFreshProducts = async () => {

    const response = await api.get(
        "/fresh-products/my-products"
    );

    return response.data;

};


// Add fresh product (multipart form data - images)
export const addFreshProduct = async (formData) => {

    const response = await api.post(
        "/fresh-products",
        formData,
        {
            headers: { "Content-Type": "multipart/form-data" },
        }
    );

    return response.data;

};


// Update fresh product (multipart form data - images)
export const updateFreshProduct = async (id, formData) => {

    const response = await api.put(
        `/fresh-products/${id}`,
        formData,
        {
            headers: { "Content-Type": "multipart/form-data" },
        }
    );

    return response.data;

};


// Delete fresh product
export const deleteFreshProduct = async (id) => {

    const response = await api.delete(
        `/fresh-products/${id}`
    );

    return response.data;

};