import { configureStore } from "@reduxjs/toolkit";
import { middleware } from "./middleware";

import authReducer from "./slices/authSlice/authSlice";
import userReducer from "./slices/userSlice/userSlice";

/* Instruments */

const reducer = {
  auth: authReducer,
  user: userReducer,
};

export const reduxStore = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(middleware);
  },
});
