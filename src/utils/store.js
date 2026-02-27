import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import companyReducer from "./companySlice";
import listsReducer from "./listsSlice";
import savedReducer from "./savedSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    company: companyReducer,
    lists: listsReducer,
    saved: savedReducer
  }
});