import { configureStore } from "@reduxjs/toolkit";
import plantsReducer from "./plantsSlice";
import addonsReducer from "./addonsSlice";
import careReducer from "./careSlice";

export const store = configureStore({
  reducer: {
    plants: plantsReducer,
    addons: addonsReducer,
    care: careReducer,
  },
});

export default store;
