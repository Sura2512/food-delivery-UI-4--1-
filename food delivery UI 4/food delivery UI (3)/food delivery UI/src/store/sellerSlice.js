import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  analytics: {
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    availableFoodItems: 0,
  },
  restaurants: [],
  foodItems: [],
  orders: [],
  loading: false,
  error: null,
};

export const sellerSlice = createSlice({
  name: 'seller',
  initialState,
  reducers: {
    startLoading(state) {
      state.loading = true;
      state.error = null;
    },
    finishLoading(state) {
      state.loading = false;
    },
    setAnalytics(state, action) {
      state.analytics = action.payload;
      state.loading = false;
    },
    setFoodItems(state, action) {
      state.foodItems = action.payload;
      state.loading = false;
    },
    setOrders(state, action) {
      state.orders = action.payload;
      state.loading = false;
    },
    setRestaurants(state, action) {
      state.restaurants = action.payload;
      state.loading = false;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  startLoading,
  finishLoading,
  setAnalytics,
  setFoodItems,
  setOrders,
  setRestaurants,
  setError,
} = sellerSlice.actions;

export default sellerSlice.reducer;
