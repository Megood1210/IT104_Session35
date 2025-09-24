import { createSlice } from "@reduxjs/toolkit";

interface NumbersState {
  numbers: number[];
}

const initialState: NumbersState = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "numbers",
  initialState,
  reducers: {
    generateNumbers: (state) => {
      const newList: number[] = [];
      const length = 4; 
      for (let i = 0; i < length; i++) {
        newList.push(Math.floor(Math.random() * 100)); 
      }
      state.numbers = newList;
    },
  },
});

export const { generateNumbers } = randomSlice.actions;
export default randomSlice.reducer;
