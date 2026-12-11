import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    placeOrder: {
      reducer: (state, action) => {
        state.orders.push(action.payload);
      },

      prepare: (orderData) => ({
        payload: {
          id: nanoid(),
          date: new Date().toLocaleDateString(),
          ...orderData,
        },
      }),
    },
  },
});

export const { placeOrder } = orderSlice.actions;

export default orderSlice.reducer;