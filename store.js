// store.js
import { configureStore } from '@reduxjs/toolkit';
// 這裡匯入你作業寫好的 slice reducer
import counterReducer from './redux/counterSlice';

export const store = configureStore({
  reducer: {
    // 這裡的 key (counter) 必須對應到 useSelector 裡的 state.counter
    counter: counterReducer, 
  },
});