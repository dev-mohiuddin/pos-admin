import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  lead_id: "",
  data: null,
};


const lead = createSlice({
  name: "lead",
  initialState,
    reducers: {
    setLeadId: (state, action) => {
      state.lead_id = action.payload;
      return state;
    },
    setLead: (state, action) => {
      state.data = action.payload;
      return state;
    },
    clearLead: (state) => {
      state.lead_id = "";
      state.data = null;
      return state;
    },
  },
  
});

export const { setLeadId, setLead, clearLead } = lead.actions;
export default lead.reducer;
