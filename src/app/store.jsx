import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/State/auth/authSlice";
import themeReducer from "../shared/State/themeSlice";

export let store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
  },
});
