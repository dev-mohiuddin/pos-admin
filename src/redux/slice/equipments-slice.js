import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllEquipment,
  getSingleEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from "@/api/essentials-hub/equipments";

// Get all equipment
export const fetchAllEquipment = createAsyncThunk(
  "equipment/fetchAll",
  async (_, { rejectWithValue }) => {
    const res = await getAllEquipment();
    if (res.status === "success") return res.data.equipment;
    return rejectWithValue(res.message);
  }
);

// Get single equipment
export const fetchSingleEquipment = createAsyncThunk(
  "equipment/fetchSingle",
  async (id, { rejectWithValue }) => {
    const res = await getSingleEquipment(id);
    if (res.status === "success") return res.data;
    return rejectWithValue(res.message);
  }
);

// Create equipment
export const createNewEquipment = createAsyncThunk(
  "equipment/create",
  async (data, { rejectWithValue }) => {
    const res = await createEquipment(data);
    if (res.status === "success") return res.data.equipment;
    return rejectWithValue(res.message);
  }
);

// Update equipment
export const updateExistingEquipment = createAsyncThunk(
  "equipment/update",
  async ({ id, data }, { rejectWithValue }) => {
    const res = await updateEquipment(id, data);
    if (res.status === "success") return res.data.equipment;
    return rejectWithValue(res.message);
  }
);

// Delete equipment
export const deleteExistingEquipment = createAsyncThunk(
  "equipment/delete",
  async (id, { rejectWithValue }) => {
    const res = await deleteEquipment(id);
    if (res.status === "success") return id;
    return rejectWithValue(res.message);
  }
);

const equipmentSlice = createSlice({
  name: "equipment",
  initialState: {
    equipments: [],
    singleEquipment: null,
    loading: false,
    error: null,
    successMsg: null,
  },
  reducers: {
    clearEquipmentState: (state) => {
      state.singleEquipment = null;
      state.error = null;
      state.successMsg = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchAll
      .addCase(fetchAllEquipment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMsg = null;
      })
      .addCase(fetchAllEquipment.fulfilled, (state, action) => {
        state.loading = false;
        state.equipments = action.payload;
        state.successMsg = "Equipments fetched successfully.";
      })
      .addCase(fetchAllEquipment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // fetchSingle
      .addCase(fetchSingleEquipment.fulfilled, (state, action) => {
        state.singleEquipment = action.payload;
        state.successMsg = "Single equipment fetched.";
      })

      // create
      .addCase(createNewEquipment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMsg = null;
      })
      .addCase(createNewEquipment.fulfilled, (state, action) => {
        state.equipments.push(action.payload);
        state.loading = false;
        state.successMsg = "Equipment created successfully.";
      })
      .addCase(createNewEquipment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // update
      .addCase(updateExistingEquipment.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateExistingEquipment.fulfilled, (state, action) => {
        const index = state.equipments.findIndex(
          (e) => e.id === action.payload.id
        );
        if (index !== -1) {
          state.equipments[index] = action.payload;
          state.successMsg = "Equipment updated successfully.";
        }
        state.loading = false;
      })

      // delete
      .addCase(deleteExistingEquipment.fulfilled, (state, action) => {
        state.equipments = state.equipments.filter(
          (e) => e.id !== action.payload
        );
        state.successMsg = "Equipment deleted successfully.";
      });
  },
});

export const { clearEquipmentState } = equipmentSlice.actions;

export default equipmentSlice.reducer;
