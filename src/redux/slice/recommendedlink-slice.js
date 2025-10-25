import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllRecommendedLink,
  createRecommendedLink,
  updateRecommendedLink,
  getSingleRecommendedLink,
  deleteRecommendedLink,
} from "@/api/essentials-hub/recommended-link-slice";

// Async Thunks
export const fetchAllRecommendedLinks = createAsyncThunk(
  "recommendedLinks/fetchAll",
  async (_, { rejectWithValue }) => {
    const res = await getAllRecommendedLink();
    if (res.status === "success") return res.data.recommendedLink;
    return rejectWithValue(res.message);
  }
);

export const fetchSingleRecommendedLink = createAsyncThunk(
  "recommendedLinks/fetchSingle",
  async (id, { rejectWithValue }) => {
    const res = await getSingleRecommendedLink(id);
    if (res.status === "success") return res.data.recommendedLink;
    return rejectWithValue(res.message);
  }
);

export const createNewRecommendedLink = createAsyncThunk(
  "recommendedLinks/create",
  async (data, { rejectWithValue }) => {
    const res = await createRecommendedLink(data);
    if (res.status === "success") return res.data.recommendedLink;
    return rejectWithValue(res.message);
  }
);

export const updateExistingRecommendedLink = createAsyncThunk(
  "recommendedLinks/update",
  async ({ id, data }, { rejectWithValue }) => {
    const res = await updateRecommendedLink(id, data);
    if (res.status === "success") return res.data.recommendedLink;
    return rejectWithValue(res.message);
  }
);

export const deleteRecommendedLinkById = createAsyncThunk(
  "recommendedLinks/delete",
  async (id, { rejectWithValue }) => {
    const res = await deleteRecommendedLink(id);
    if (res.status === "success") return id;
    return rejectWithValue(res.message);
  }
);

// Initial State
const initialState = {
  allLinks: [],
  singleLink: null,
  loading: false,
  error: null,
  success: null,
};

const recommendedLinksSlice = createSlice({
  name: "recommendedLinks",
  initialState,
  reducers: {
    clearRecommendedLinkState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // Fetch All
      .addCase(fetchAllRecommendedLinks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllRecommendedLinks.fulfilled, (state, action) => {
        state.loading = false;
        state.allLinks = action.payload;
      })
      .addCase(fetchAllRecommendedLinks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Single
      .addCase(fetchSingleRecommendedLink.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleRecommendedLink.fulfilled, (state, action) => {
        state.loading = false;
        state.singleLink = action.payload;
      })
      .addCase(fetchSingleRecommendedLink.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createNewRecommendedLink.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createNewRecommendedLink.fulfilled, (state, action) => {
        state.loading = false;
        state.success = "Recommended link created successfully.";
        state.allLinks.push(action.payload);
      })
      .addCase(createNewRecommendedLink.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateExistingRecommendedLink.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateExistingRecommendedLink.fulfilled, (state, action) => {
        state.loading = false;
        state.success = "Recommended link updated successfully.";
        const index = state.allLinks.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.allLinks[index] = action.payload;
        }
      })
      .addCase(updateExistingRecommendedLink.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteRecommendedLinkById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteRecommendedLinkById.fulfilled, (state, action) => {
        state.loading = false;
        state.success = "Recommended link deleted successfully.";
        state.allLinks = state.allLinks.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(deleteRecommendedLinkById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearRecommendedLinkState } = recommendedLinksSlice.actions;

export default recommendedLinksSlice.reducer;
