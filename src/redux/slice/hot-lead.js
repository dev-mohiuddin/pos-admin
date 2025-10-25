import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hot_lead_id: "",
  data: null,
};


const hot_lead = createSlice({
  name: "hot_lead",
  initialState,
    reducers: {
    setHotLeadId: (state, action) => {
      state.hot_lead_id = action.payload;
      return state;
    },
    setHotLead: (state, action) => {
      state.data = action.payload;
      return state;
    },
  },
  
});

export const { setHotLeadId, setHotLead } = hot_lead.actions;
export default hot_lead.reducer;
