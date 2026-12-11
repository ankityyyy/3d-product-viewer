
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

/* ================= SIGNUP ================= */
export const signup = createAsyncThunk(
  "auth/signup",
  async ({ name, email, password }, thunkAPI) => {
    try {
      const { data } = await api.post("/user/v1/register", {
        name,
        email,
        password,
      });

      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Signup failed" }
      );
    }
  }
);

/* ================= LOGIN ================= */
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const { data } = await api.post("/user/v1/login", {
        email,
        password,
      });

      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Login failed" }
      );
    }
  }
);

/* ================= LOGOUT ================= */
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.post("/user/v1/logout");
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Logout failed" }
      );
    }
  }
);

/* ================= GET CURRENT USER ================= */
export const getUser = createAsyncThunk(
  "auth/getUser",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get("/user/v1/me");
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || { message: "Not authenticated" }
      );
    }
  }
);

/* ================= INITIAL STATE ================= */
const initialState = {
  user: null,
  loading: false,
  authLoading: true,
  error: null,
  successMessage: "",
};

/* ================= AUTH SLICE ================= */
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // SIGNUP
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = "";
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.successMessage = action.payload.message;
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Signup failed";
      })

      // LOGIN
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = "";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.successMessage = action.payload.message;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Login failed";
      })

      // LOGOUT
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = null;
        state.successMessage = action.payload.message;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Logout failed";
      })

      // CURRENT USER
      .addCase(getUser.pending, (state) => {
        state.authLoading = true;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.authLoading = false;
        state.user = action.payload.user;
      })
      .addCase(getUser.rejected, (state) => {
        state.authLoading = false;
        state.user = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;

export default authSlice.reducer;
