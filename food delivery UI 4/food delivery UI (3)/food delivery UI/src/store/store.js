import { configureStore } from '@reduxjs/toolkit';
import sellerReducer from './sellerSlice';

export default configureStore({
  reducer: {
    seller: sellerReducer,
  },
});
