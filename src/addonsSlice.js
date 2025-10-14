// addonsSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const addonsSlice = createSlice({
  name: "addons",
  initialState: [
    {
      img: "https://i.pinimg.com/1200x/ea/a1/58/eaa158fdf68c708474bb266fd8edb8d1.jpg",
      name: "White Washed Finish Ceramic Pot, Small",
      cost: 271,
      quantity: 0,
    },
    {
      img: "https://i.pinimg.com/736x/50/96/6d/50966d39333866b29b919ddf47ec8c0f.jpg",
      name: "Organic Fertilizer",
      cost: 100,
      quantity: 0,
    },
    {
      img: "https://i.pinimg.com/736x/4c/a2/ab/4ca2abe793d3d7ddb14cae23be1d88dd.jpg",
      name: "Bestguard All Steel Garden Shovel",
      cost: 10,
      quantity: 0,
    },
  ],
  reducers: {
    incrementAddonsQuantity: (state, action) => {
      const index = action.payload;
      if (state[index]) {
        state[index].quantity++;
      }
    },
    decrementAddonsQuantity: (state, action) => {
      const index = action.payload;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementAddonsQuantity, decrementAddonsQuantity } = addonsSlice.actions;
export default addonsSlice.reducer;
