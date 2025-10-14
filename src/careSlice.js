// careSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const careSlice = createSlice({
  name: "care",
  initialState: [
    { name: "Repotting Service", cost: 150, selected: false },
    { name: "Express Delivery", cost: 200, selected: false },
    { name: "Monthly Maintenance", cost: 499, selected: false },
  ],
  reducers: {
    toggleCareSelection: (state, action) => {
      const index = action.payload;
      if (state[index]) {
        state[index].selected = !state[index].selected;
      }
    },
  },
});

export const { toggleCareSelection } = careSlice.actions;
export default careSlice.reducer;
