import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: [],
  reducers: {
    toggleFavourite: (state, action) => {
      const id = action.payload;
      const index = state.indexOf(id);
      if (index !== -1) {
    state.splice(index, 1); // remove
    } else {
        state.push(id); // add
    }
    console.log(
  "FAVOURITES SLICE STATE:",
  JSON.parse(JSON.stringify(state))
);
    }
    
}
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;