import { createSlice } from "@reduxjs/toolkit";

const lightSlice = createSlice({
  name: "light",
  initialState: { kitchen: false },
  reducers: {
    toggleKitchen: (state) => {
      state.kitchen = !state.kitchen;
    },
  },
});

export const { toggleKitchen } = lightSlice.actions;
export default lightSlice.reducer;
