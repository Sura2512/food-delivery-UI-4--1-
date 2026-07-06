import api from "./api";

export const placeOrder = async (order, userId) => {
    const response = await api.post("/orders/place", order, { params: { userId } });
    return response.data;
};

export const getOrders = async (userId) => {
    const response = await api.get("/orders/my-orders", { params: { userId } });
    return response.data;
};

export const getActiveOrders = async (userId) => {
    const response = await api.get("/orders/active", { params: { userId } });
    return response.data;
};

export const getOrderHistory = async (userId) => {
    const response = await api.get("/orders/history", { params: { userId } });
    return response.data;
};
