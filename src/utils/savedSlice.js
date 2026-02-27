import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searches: JSON.parse(localStorage.getItem("savedSearches")) || []
};

const savedSlice = createSlice({
  name: "saved",
  initialState,
  reducers: {
    saveSearch: (state, action) => {
      state.searches.push(action.payload);
      localStorage.setItem("savedSearches", JSON.stringify(state.searches));
    },

    deleteSearch: (state, action) => {
      state.searches = state.searches.filter(s => s.id !== action.payload);
      localStorage.setItem("savedSearches", JSON.stringify(state.searches));
    }
  }
});

export const { saveSearch, deleteSearch } = savedSlice.actions;
export default savedSlice.reducer;