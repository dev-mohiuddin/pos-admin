import { createSlice } from "@reduxjs/toolkit";
import { add } from "date-fns";

const initialState = {
  cancel: false,

  client_detail_id: "",
  client_id: "",
  business_id: "",
  restaurant_id: "",
  clientDetails: {
    saved: false,
    data: null,
  },
  assignees: [],
  followupNotes: [],
  businessLocation: {
    saved: false,
    data: null,
  },
  key_contact: [],
  decision_maker: [],
  outletRequirements: {
    saved: false,
    data: null,
    software_modules: [],
  },
  invoice: {},
  agreement: {},
};

const quick_signup = createSlice({
  name: "quick_signup",
  initialState,
  reducers: {
    cancel: (state) => {
      if (state.cancel) {
        console.log("Quick Signup Cancelled");
        state.cancel = true;
      } else {
        console.log("Quick Signup Not Cancelled");
        state.cancel = false;
      }
      return state;
    },

    setClientDetails: (state, action) => {
      state.clientDetails.data = action.payload;

      return state;
    },
    setId: (state, action) => {
      state.client_detail_id = action.payload;
      return state;
    },
    setBusinessId: (state, action) => {
      state.business_id = action.payload;
      return state;
    },
    setClientId: (state, action) => {
      state.client_id = action.payload;
      return state;
    },
    setRestaurantId: (state, action) => {
      state.restaurant_id = action.payload;
      return state;
    },

    savedClientDetails: (state, action) => {
      state.clientDetails.saved = action.payload;
      return state;
    },

    setBusinessLocation: (state, action) => {
      state.businessLocation.data = action.payload;
      return state;
    },

    savedBusinessLocation: (state, action) => {
      state.businessLocation.saved = action.payload;
      return state;
    },
    addKeyContact: (state, action) => {
      state.key_contact = [action.payload, ...state.key_contact];
    },
    setKeyContact: (state, action) => {
      state.key_contact = action.payload;
    },
    addDecisionMaker: (state, action) => {
      state.decision_maker = [action.payload, ...state.decision_maker];
    },
    setDecisionMaker: (state, action) => {
      state.decision_maker = action.payload;
    },
    savedOutletRequirements: (state, action) => {
      state.outletRequirements.saved = action.payload;
      return state;
    },
    setOutletRequirements: (state, action) => {
      state.outletRequirements.data = action.payload;
      return state;
    },
    addSoftwareModule: (state, action) => {
      state.outletRequirements.software_modules.push(action.payload);
      return state;
    },
  },
});

export const {
  cancel,
  setClientDetails,
  setId,
  savedClientDetails,
  setBusinessLocation,
  savedBusinessLocation,
  addKeyContact,
  setKeyContact,
  addDecisionMaker,
  setDecisionMaker,
  setOutletRequirements,
  savedOutletRequirements,
  setBusinessId,
  setClientId,
  setRestaurantId,
} = quick_signup.actions;
export default quick_signup.reducer;
