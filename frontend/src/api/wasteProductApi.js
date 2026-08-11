import api from "./axios";


// Get all waste products (waste marketplace, supports filter/sort params)
export const getWasteProducts = async (params = {}) => {

    const response = await api.get(
        "/waste",
        { params }
    );
    // console.log(response.data);

    return response.data;

};


// Get single waste product by id (waste detail page)
export const getWasteProductById = async (id) => {

    const response = await api.get(
        `/waste/${id}`
    );

    return response.data;

};


// Get logged-in seller's own waste products
export const getMyWasteProducts = async () => {

    const response = await api.get(
        "/waste/my-waste-products"
    );

    return response.data;

};


// Add waste product (multipart form data - images)
export const addWasteProduct = async (formData) => {

    const response = await api.post(
        "/waste",
        formData,
        {
            headers: { "Content-Type": "multipart/form-data" },
        }
    );

    return response.data;

};


// Update waste product (multipart form data - images)
export const updateWasteProduct = async (id, formData) => {

    const response = await api.put(
        `/waste/${id}`,
        formData,
        {
            headers: { "Content-Type": "multipart/form-data" },
        }
    );

    return response.data;

};


// Delete waste product
export const deleteWasteProduct = async (id) => {

    const response = await api.delete(
        `/waste/${id}`
    );

    return response.data;

};