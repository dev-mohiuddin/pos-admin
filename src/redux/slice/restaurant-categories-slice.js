// src/redux/slices/restaurantCategoriesSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllRestaurantCtg,
  getAllRestaurantSubCtg,
  getSingleCgt,
  createRestaurantCtg,
  updateRestaurantCtg,
  deleteRestaurantCtg,
} from "@/api/essentials-hub/resturant-categories";

// Thunks
export const fetchAllCategories = createAsyncThunk(
  "restaurantCategories/fetchAll",
  async (_, { rejectWithValue }) => {
    const res = await getAllRestaurantCtg();
    if (res.status === "success") return res.data.restaurant_categories;
    return rejectWithValue(res.message);
  }
);

export const fetchSubCategories = createAsyncThunk(
  "restaurantCategories/fetchSub",
  async (_, { rejectWithValue }) => {
    const res = await getAllRestaurantSubCtg();
    if (res.status === "success") return res.data.restaurant_subcategories;
    return rejectWithValue(res.message);
  }
);

export const fetchSingleCategory = createAsyncThunk(
  "restaurantCategories/fetchOne",
  async (id, { rejectWithValue }) => {
    const res = await getSingleCgt(id);
    if (res.status === "success") return res.data.restaurant_categories;
    return rejectWithValue(res.message);
  }
);

export const createCategory = createAsyncThunk(
  "restaurantCategories/create",
  async (data, { rejectWithValue }) => {
    const res = await createRestaurantCtg(data);
    if (res.status === "success") return res.data.restaurant_category;
    return rejectWithValue(res.message);
  }
);

export const updateCategory = createAsyncThunk(
  "restaurantCategories/update",
  async ({ id, data, type }, { rejectWithValue }) => {
    const res = await updateRestaurantCtg(id, data);
    if (res.status === "success")
      return { payload: res?.data?.restaurant_category, type };
    return rejectWithValue(res.message);
  }
);

export const deleteCategory = createAsyncThunk(
  "restaurantCategories/delete",
  async ({ id, type }, { rejectWithValue }) => {
    const res = await deleteRestaurantCtg(id);
    if (res.status === "success") return { id, type };
    return rejectWithValue(res.message);
  }
);

// Initial state
const initialState = {
  categories: [],
  subCategories: [],
  singleCategory: null,
  loading: false,
  createLoading: false,
  error: null,
  success: null,
};

// Slice
const restaurantCategoriesSlice = createSlice({
  name: "restaurantCategories",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchAllCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(fetchAllCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchAllCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch sub categories
      .addCase(fetchSubCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.subCategories = action.payload;
      })
      .addCase(fetchSubCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch single
      .addCase(fetchSingleCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.singleCategory = action.payload;
      })
      .addCase(fetchSingleCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createCategory.pending, (state) => {
        state.createLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.createLoading = false;
        state.categories.push(action.payload);
        state.success = "Category created successfully!";
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateCategory.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.createLoading = false;
        const { type, payload } = action.payload;

        if (type === "category") {
          state.categories = state.categories.map((cat) =>
            cat.id === payload.id ? payload : cat
          );
        } else if (type === "subcategory") {
          state.subCategories = state.subCategories.map((cat) =>
            cat.id === payload.id ? payload : cat
          );
        }

        state.success = `${
          type === "category" ? "Category" : "Subcategory"
        } update successfully!`;
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteCategory.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.createLoading = false;
        const { id, type } = action.payload;

        if (type === "category") {
          state.categories = state.categories.filter((cat) => cat.id !== id);
        } else if (type === "subcategory") {
          state.subCategories = state.subCategories.filter(
            (sub) => sub.id !== id
          );
        }

        state.success = `${
          type === "category" ? "Category" : "Subcategory"
        } deleted successfully!`;
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearMessages } = restaurantCategoriesSlice.actions;
export default restaurantCategoriesSlice.reducer;
