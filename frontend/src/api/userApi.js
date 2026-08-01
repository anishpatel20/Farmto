import api from "./axios";

// Get logged-in user profile
export const getProfile = async () => {
    const response = await api.get("/users/profile");
    return response.data;
};

// Update profile
export const updateProfile = async (formData) => {

    const response = await api.put(
        "/users/profile",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const changePassword = async (passwordData) => {
    const response = await api.put(
        "/users/change-password",
        passwordData
    );

    return response.data;
};