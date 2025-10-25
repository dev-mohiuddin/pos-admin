import { loginApi } from "@/api/user";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  isLoading: false,
  user: null,
};

// Load user data from localStorage if available
const storedUser = localStorage.getItem("user");
const storedToken = localStorage.getItem("token");

if (storedUser && storedToken) {
  initialState.user = JSON.parse(storedUser);
  initialState.isAuthenticated = true;
}

export const signInUser = createAsyncThunk("/auth/sign-in", async (data) => {
  const res = await loginApi(data);
  console.log(res);

  return res;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signInUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(signInUser.fulfilled, (state, action) => {
        if (action.payload.status === "success") {
          state.isAuthenticated = true;
          state.user = action.payload.data.user;
          localStorage.setItem("token", action.payload.data.token);
          localStorage.setItem("user", JSON.stringify(action.payload.data.user));
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          state.isAuthenticated = false;
          state.user = null;
        }
      })
      .addCase(signInUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
