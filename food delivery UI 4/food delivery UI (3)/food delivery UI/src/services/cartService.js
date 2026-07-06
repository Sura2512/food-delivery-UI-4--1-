// Note: Cart is now handled locally via CartContext, keeping this file for backwards compatibility
import api from "./api";

// These functions are placeholders, we're using local cart instead
export const getCartItems = (userId) =>
    api.get(`/cart/user/${userId}`);

export const addToCart = (cartItem) =>
    api.post("/cart", cartItem);

export const updateCartItem = (id, quantity) =>
    api.put(`/cart/${id}`, null, { params: { quantity } });

export const deleteCartItem = (id) =>
    api.delete(`/cart/${id}`);
