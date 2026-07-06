import api from "./api";

export const getRestaurants = async (filters = {}) => {
    const response = await api.get('/restaurants', { params: filters });
    return response.data;
};
