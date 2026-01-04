import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { counterValue: 0 },
  reducers: {
    // 拆分為兩個 actions
    increaseOne: (state) => {
      state.counterValue += 1;
    },
    decreaseOne: (state) => {
      state.counterValue -= 1;
    },
  },
});
// 匯出新的 actions
export const { increaseOne, decreaseOne } = counterSlice.actions;
export const selectCounter = (state: any) => state.counter.counterValue;
export default counterSlice.reducer;