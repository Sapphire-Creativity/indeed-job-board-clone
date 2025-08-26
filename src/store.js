import { configureStore } from "@reduxjs/toolkit";
import jobSliceReducer from "./slices/jobsSlice";
export const store = configureStore({
  reducer: {
    jobs: jobSliceReducer,
  },
});
