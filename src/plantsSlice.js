// plantsSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const plantsSlice = createSlice({
  name: "plants",
  initialState: [
    {
      img: "https://unbeleafable.ph/wp-content/uploads/2020/12/alocasia-cucullata-1-300x300.png",
      name: "Alocasia Cucullata",
      cost: 199,
      quantity: 0,
    },
    {
      img: "https://unbeleafable.ph/wp-content/uploads/2022/08/9-300x300.png",
      name: "Alocasia Cuprea",
      cost: 1199,
      quantity: 0,
    },
    {
      img: "https://unbeleafable.ph/wp-content/uploads/2022/01/OPTIMIZE-3-300x300.png",
      name: "Alocasia Sanderiana",
      cost: 799,
      quantity: 0,
    },
    {
      img: "https://unbeleafable.ph/wp-content/uploads/2022/07/8-300x300.png",
      name: "Alocasia Silver Dragon Scale",
      cost: 1199,
      quantity: 0,
    },
  ],
  reducers: {
    incrementQuantity: (state, action) => {
      const index = action.payload;
      if (state[index]) {
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const index = action.payload;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = plantsSlice.actions;
export default plantsSlice.reducer;
