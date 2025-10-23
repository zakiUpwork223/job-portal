import { createSlice, current } from '@reduxjs/toolkit';
import {
  signup,
  login,
  forgotPassword,
  verifyUser,
  resetPassword,
} from './authThunk';

const initialState = {
  loading: false,
  loggedIn: false,
  error: null,
  signupStatus: '',
  isUserVerified: false,
  isPasswordUpdated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.loading = false;
      state.loggedIn = false;
      state.error = null;
      state.signupStatus = '';
      state.isUserVerified = false;
      state.isPasswordUpdated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.loggedIn = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.signupStatus = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.loggedIn = true;
        state.signupStatus = 'success';
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.signupStatus = 'failed';
      })
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(verifyUser.pending, (state) => {
        state.loading = true;
        state.isUserVerified = false;
        state.error = null;
      })
      .addCase(verifyUser.fulfilled, (state) => {
        state.loading = false;
        state.isUserVerified = true;
        state.error = null;
      })
      .addCase(verifyUser.rejected, (state, action) => {
        state.loading = false;
        state.isUserVerified = false;
        state.error = action.error.message;
      })

      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.isPasswordUpdated = false;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false;
        state.isPasswordUpdated = true;
        state.error = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.isPasswordUpdated = false;
        state.error = action.error.message;
      })
      .addCase(logout, (state) => {
        state.loading = false;
        state.loggedIn = false;
        state.error = null;
        state.signupStatus = '';
        state.isUserVerified = false;
        state.isPasswordUpdated = false;
      });;
  },
});

export default authSlice.reducer;
export const { logout } = authSlice.actions;
