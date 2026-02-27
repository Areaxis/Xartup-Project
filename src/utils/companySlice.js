import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

// GET SINGLE COMPANY
export const fetchCompanyById = createAsyncThunk(
  "company/fetchById",
  async (id) => {
    const res = await api.get(`/companies/${id}`);
    return res.data;
  }
);

// ENRICH COMPANY
export const enrichCompany = createAsyncThunk(
  "company/enrich",
  async (website) => {
    const res = await api.post("/enrich", { url: website });
    return res.data;
  }
);

const companySlice = createSlice({
  name: "company",
  initialState: {
    company: null,
    enrichment: null,
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanyById.fulfilled, (state, action) => {
        state.company = action.payload;
      })
      .addCase(enrichCompany.pending, (state) => {
        state.loading = true;
      })
      .addCase(enrichCompany.fulfilled, (state, action) => {
        state.enrichment = action.payload;
        state.loading = false;
      });
  }
});

export default companySlice.reducer;