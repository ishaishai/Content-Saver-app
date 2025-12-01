import { configureStore } from "@reduxjs/toolkit";
import contentReducer from "./slices/contentSlice";
import metadataReducer from "./slices/metadataSlice";

export const store = configureStore({
  reducer: {
    content: contentReducer,
    metadata: metadataReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const selectIsLoading = (state: RootState) =>
  state.content.loading || state.metadata.loading;
