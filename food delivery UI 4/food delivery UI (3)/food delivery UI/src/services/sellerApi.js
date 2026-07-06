import api from './api';

export const sellerAuthService = {
  async loginSeller(payload) {
    return api.post('/auth/login', payload).then((res) => res.data);
  },
  async registerSeller(payload) {
    return api.post('/auth/register', {
      name: payload.name,
      email: payload.email,
      mobile: payload.mobile,
      password: payload.password,
      role: "SELLER",
    }).then((res) => res.data);
  },
};

export const restaurantService = {
  async createRestaurant(payload) {
    return api.post('/restaurants', payload).then((res) => res.data);
  },
  async updateRestaurant(id, payload) {
    return api.put(`/restaurants/${id}`, payload).then((res) => res.data);
  },
};

export const foodService = {
  async fetchFoodItems() {
    return api.get('/foods').then((res) => res.data);
  },
  async createFoodItem(payload) {
    return api.post('/foods', payload).then((res) => res.data);
  },
  async updateFoodItem(id, payload) {
    return api.put(`/foods/${id}`, payload).then((res) => res.data);
  },
  async deleteFoodItem(id) {
    return api.delete(`/foods/${id}`).then((res) => res.data);
  },
};

export const orderService = {
  async fetchOrders() {
    return api.get('/orders').then((res) => res.data);
  },
  async updateOrderStatus(orderId, status) {
    return api.patch(`/orders/${orderId}/status`, { status }).then((res) => res.data);
  },
};