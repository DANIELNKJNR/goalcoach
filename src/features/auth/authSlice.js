import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  status: 'loading',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action) {
      const user = action.payload;
      state.user = user ? { id: user.id, email: user.email } : null;
      state.status = user ? 'authenticated' : 'unauthenticated';
    },
  },
});

export const { setSession } = authSlice.actions;

export const selectUser = (state) => state.auth.user;
export const selectAuthStatus = (state) => state.auth.status;

export default authSlice.reducer;