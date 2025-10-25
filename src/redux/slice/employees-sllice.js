// src/redux/slice/employees-slice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllEmployees,
  getSingleEmployees,
  createEmployees,
  updateEmployees,
  deleteEmployees,
} from "@/api/employees/employees";

// Thunks

export const fetchAllEmployees = createAsyncThunk(
  "employees/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    const {
      page = 1,
      perPage = 10,
      orderBy = "created_at",
      orderDirection = "desc",
    } = params;

    const res = await getAllEmployees(
      `?page=${page}&per_page=${perPage}&order_by=${orderBy}&order_direction=${orderDirection}`
    );

    if (res.status === "success") {
      return res.data;
    }
    return rejectWithValue(res.message);
  }
);

export const fetchSingleEmployee = createAsyncThunk(
  "employees/fetchOne",
  async (id, { rejectWithValue }) => {
    const res = await getSingleEmployees(id);
    if (res.status === "success") return res.data.employee;
    return rejectWithValue(res.message);
  }
);

export const createNewEmployee = createAsyncThunk(
  "employees/create",
  async (data, { rejectWithValue }) => {
    const res = await createEmployees(data);
    if (res.status === "success") return res.data.employee;
    return rejectWithValue(res.message);
  }
);

export const updateExistingEmployee = createAsyncThunk(
  "employees/update",
  async ({ id, data }, { rejectWithValue }) => {
    const res = await updateEmployees(id, data);
    if (res.status === "success") return res.data.employee;
    return rejectWithValue(res.message);
  }
);

export const deleteEmployeeById = createAsyncThunk(
  "employees/delete",
  async (id, { rejectWithValue }) => {
    const res = await deleteEmployees(id);
    if (res.status === "success") return id;
    return rejectWithValue(res.message);
  }
);

// Initial State

const initialState = {
  employees: [],
  singleEmployee: null,
  pagination: null,

  getLoading: false,
  createLoading: false,
  updateLoading: false,
  deleteLoading: false,

  success: null,
  error: null,
  requestStatus: false,
};

// Slice

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    clearEmployeeMessages: (state) => {
      state.success = null;
      state.error = null;
      state.requestStatus = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All
      .addCase(fetchAllEmployees.pending, (state) => {
        state.getLoading = true;
        state.error = null;
      })
      .addCase(fetchAllEmployees.fulfilled, (state, action) => {
        state.getLoading = false;
        state.employees = action.payload.employees;
        state.pagination = action.payload.pagination;
        state.requestStatus = true;
      })
      .addCase(fetchAllEmployees.rejected, (state, action) => {
        state.getLoading = false;
        state.error = action.payload;
      })

      // Fetch Single
      .addCase(fetchSingleEmployee.pending, (state) => {
        state.getLoading = true;
        state.error = null;
      })
      .addCase(fetchSingleEmployee.fulfilled, (state, action) => {
        state.getLoading = false;
        state.singleEmployee = action.payload;
        state.requestStatus = true;
      })
      .addCase(fetchSingleEmployee.rejected, (state, action) => {
        state.getLoading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createNewEmployee.pending, (state) => {
        state.createLoading = true;
        state.error = null;
      })
      .addCase(createNewEmployee.fulfilled, (state, action) => {
        state.createLoading = false;
        state.employees.push(action.payload);
        state.success = "Employee created successfully!";
        state.requestStatus = true;
      })
      .addCase(createNewEmployee.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(updateExistingEmployee.pending, (state) => {
        state.updateLoading = true;
        state.error = null;
      })
      .addCase(updateExistingEmployee.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.employees = state.employees.map((emp) =>
          emp.id === action.payload.id ? action.payload : emp
        );
        state.success = "Employee updated successfully!";
        state.requestStatus = true;
      })
      .addCase(updateExistingEmployee.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteEmployeeById.pending, (state) => {
        state.deleteLoading = true;
        state.error = null;
      })
      .addCase(deleteEmployeeById.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.employees = state.employees.filter(
          (emp) => emp.id !== action.payload
        );
        state.success = "Employee deleted successfully!";
        state.requestStatus = true;
      })
      .addCase(deleteEmployeeById.rejected, (state, action) => {
        state.deleteLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearEmployeeMessages } = employeeSlice.actions;
export default employeeSlice.reducer;
