import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userToken: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    login: (state, action) => {
      state.userToken = action.payload;
    },
    logout: (state) => {
      state.userToken = null;
    },
  },
});

export const { login, logout } = appSlice.actions;
export default appSlice.reducer;
