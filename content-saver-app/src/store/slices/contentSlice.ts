import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchContents = createAsyncThunk(
  "content/fetch",
  async (filters:any) => {
    const res = await axios.post(`/api/content`, filters);
    return res.data;
  }
);

export const addContent = createAsyncThunk(
  "content/add",
  async (url: string) => {
    const res = await axios.post("/api/scrape", { url });
    return res.data.content;
  }
);

export const deleteContent = createAsyncThunk(
  "content/delete",
  async (id: number) => {
    await axios.delete(`/api/content?id=${id}`);
    return id;
  }
);

const contentSlice = createSlice({
  name: "content",
  initialState: {
    items: [],
    loading: false,
    filters: { category: "all", search: "" },
  },
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchContents.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(addContent.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(deleteContent.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item: any) => item.id !== action.payload
        );
      });
  },
});

export const { setFilter } = contentSlice.actions;
export default contentSlice.reducer;
