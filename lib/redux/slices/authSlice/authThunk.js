import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "../../../services/api";

export const login = createAsyncThunk("auth/login", async (credentials) => {
  try {
    const response = await api.post("auth/login/", credentials);
    if (response?.data) {
      const { access_token } = response?.data;
      localStorage.setItem("token", access_token);
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    localStorage.removeItem("token");
    throw error;
  }
});

export const signup = createAsyncThunk("auth/signup", async (user) => {
  try {
    const response = await api.post("auth/signup/", user);
    if (response?.data) {
      const { access_token } = response?.data;
      console.log("Token is: ", access_token);
      localStorage.setItem("token", access_token);
      return response.data;
    }
  } catch (error) {
    console.log("errrr is ", error);
    localStorage.removeItem("token");
    throw error;
  }
});

export const authWithLinkedIn = createAsyncThunk(
  "auth/getLinkedinData",
  async (code) => {
    console.log("Code", code);
    try {
      const response = await api.get(`auth/getLinkedinData?code=${code}`);
      if (response?.data) {
        const { access_token } = response?.data;
        console.log("Token inside API: ", access_token);
        if (access_token) {
          localStorage.setItem("token", access_token);
        }
        return response.data;
      }
    } catch (error) {
      console.log("errrr is ", error);
      localStorage.clear();
      throw error;
    }
  }
);

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async ({ data, toast }) => {
    try {
      const res = await axios.post(
        "https://api.spp.community/auth/forgot-password",
        data
      );
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
      throw error?.response?.data?.message;
    }
  }
);

export const verifyUser = createAsyncThunk("auth/verifyUser", async (user) => {
  try {
    const res = await axios.get(
      `https://api.spp.community/users/${user.id}/verify/${user.token}`
    );
    localStorage.setItem("token", res?.data?.token);
  } catch (error) {
    throw error;
  }
});

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (data) => {
    try {
      const headers = {
        Authorization: `Bearer ${data.token}`,
      };

      const body = {
        password: data.password,
      };

      const res = await axios.put(
        "https://api.spp.community/users/reset-password",
        body,
        { headers }
      );
      data.toast.success(res?.data?.message);
      data.navigateToLogin();
    } catch (error) {
      data.toast.success(error?.response?.data?.message);

      throw error;
    }
  }
);
