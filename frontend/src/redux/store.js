import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/counterSlice"
import userSlice from "./slices/userSlice.js";

export const store = configureStore({
  reducer: {
    counter:counterReducer,
    user:userSlice
  }
});