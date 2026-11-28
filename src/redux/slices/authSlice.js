// slices/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const token = localStorage.getItem("token");

// const initialState = {
//   splashLoading: true,
//   isAuthenticated: false,
//   user: null,
//   token: null,
//   role: "",
//   // permissions: [],
// };

const initialState = {
  splashLoading: true,
  isAuthenticated: !!token,
  user: null,
  permissions: null,
  token: token || null,
  role: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    endSplashLoading: (state, action) => {
      state.splashLoading = false;
    },
    login: (state, action) => {
      // console.log('tken', action.payload.data.token)
      // return
      state.token = action.payload.data.token;
      state.isAuthenticated = true;
    },
    setUser: (state, action) => {
      // console.log('user',action.payload.user)
      // console.log('role',action.payload.user.role)
      // return
      state.user = action.payload.user;
      state.permissions = action.payload.permissions;
      state.role = action.payload.user.role;
      state.isAuthenticated = true;
      // state.permissions =
      //   action.payload.user?.additionalRole?.[0]?.assignedPermissions || [];
    },
    logout: (state) => {
      localStorage.removeItem("token");
      localStorage.removeItem("theme");
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      state.permissions = null;
      state.role = "";
      // state.permissions = [];
    },
  },
});
// console.log(user, role, "authLSice");

export const { login, logout, endSplashLoading, setUser } = authSlice.actions;
export default authSlice.reducer;
