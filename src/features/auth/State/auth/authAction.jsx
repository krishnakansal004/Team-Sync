import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../../config/axiosInstance";

export let loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      let res = await axiosInstance.post("/auth/login", credentials);
      console.log(res);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue({
        message: err.message,
        status: err.response?.status,
      });
    }
  },
);

export let currentLoggedEmployee = createAsyncThunk(
  "auth/me",
  async (_, thunkApi) => {
    try {
      let res = await axiosInstance.get("/auth/me");
      console.log(res);
      return res.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue({
        message: err.message,
        status: err.response?.status,
      });
    }
  },
);
