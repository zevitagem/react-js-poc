import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: 0,
  step: 1,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      // Redux Toolkit uses Immer under the hood, so we can "mutate" the state
      state.value += state.step;
    },
    decrement: (state) => {
      state.value -= state.step;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    },
    setStep: (state, action) => {
      state.step = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount, reset, setStep } = counterSlice.actions;

// Selectors
export const selectCount = (state) => state.counter.value;
export const selectStep = (state) => state.counter.step;

export default counterSlice.reducer; 