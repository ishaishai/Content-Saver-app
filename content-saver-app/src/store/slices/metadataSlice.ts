import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// Define your types
interface Category {
  id: string;
  name: string;
  // add other category properties
}

interface MetadataState {
  loading: boolean;
  categories: Category[];
}

export const fetchCategories = createAsyncThunk<Category[]>(
  "metadata/fetchCategories",
  async () => {
    const result = await axios.get("/api/metadata/category");

    return result.data.categories;
  }
);

const metadataSlice = createSlice({
  name: "metadata",
  initialState: {
    loading: false,
    categories: [],
  } as MetadataState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<Category[]>) => {
        state.categories = action.payload;
        state.loading = false;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.categories = [];
        state.loading = false;
      });
  },
});

export default metadataSlice.reducer;