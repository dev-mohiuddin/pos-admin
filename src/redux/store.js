import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
import authSlice from "./slice/auth-slice";
import quick_signup from "./slice/quick-signup-slice";
import equipments from "./slice/equipments-slice";
import recommendedlink from "./slice/recommendedlink-slice";
import categories from "./slice/restaurant-categories-slice";
import lead from "./slice/lead";
import hotLead from "./slice/hot-lead";
import employees from "./slice/employees-sllice";

// Redux Persist configuration for specific slices
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"], // Only persist these slices
};

// Combine all the reducers
const rootReducer = combineReducers({
  auth: authSlice,
  quick_signup: quick_signup,
  lead: lead,
  hotLead: hotLead,
  equipments: equipments,
  recommendedlink: recommendedlink,
  categories: categories,
  employee: employees,
});

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create the store
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PURGE",
        ], // Ignore redux-persist actions
      },
    }),
});

// Setup persistor
export const persistor = persistStore(store);
export default store;
