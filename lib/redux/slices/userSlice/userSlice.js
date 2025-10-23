import { createSlice } from "@reduxjs/toolkit";
import {
  createJob,
  createCompany,
  getCompanies,
  getMyProfile,
  updateUserProfile,
  updateCompany,
} from "./userThunk.js";

const initialState = {
  userProfile: {},
  companyProfiles: [],
  userEvents: [],
  allEvents: [],
  userFeed: [],
  userConnections: [],
  networkNotificationCount: 0,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateProfileData: (state, action) => {
      state.userProfile = { ...state.userProfile, ...action.payload };
    },
    updateCompanyProfileData: (state, action) => {
      state.companyProfiles = action.payload;
    },
    updateUserEventData: (state, action) => {
      state.userEvents = action.payload;
    },
    updateUserConnections: (state, action) => {
      state.userConnections = action.payload;
    },
    updateAllEventData: (state, action) => {
      state.allEvents = action.payload;
    },
    updateUserFeedData: (state, action) => {
      state.userFeed = action.payload;
    },
    updateNetworkNotificationCount: (state, action) => {
      console.log("networkNotificationCount in user slice", action.payload);
      state.networkNotificationCount = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMyProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyProfile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(getMyProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(createCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCompany.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCompanies.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(getCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createJob.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createJob.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createJob.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCompany.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
export const { updateProfileData } = userSlice.actions;
export const { updateAllEventData } = userSlice.actions;
export const { updateUserFeedData } = userSlice.actions;
export const { updateUserEventData } = userSlice.actions;
export const { updateUserConnections } = userSlice.actions;
export const { updateCompanyProfileData } = userSlice.actions;
export const { updateNetworkNotificationCount } = userSlice.actions;
