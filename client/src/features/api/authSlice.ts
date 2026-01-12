import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "app/store";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, workspace_id: null },
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.workspace_id = user?.workspace_id || null;
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      state.workspace_id = null;
    },
  },
});

export const { setCredentials, logOut } = authSlice.actions;
export default authSlice.reducer;

export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectCurrentToken = (state: RootState) => state.auth.token;
export const selectCurrentWorkspace = (state: RootState) => state.auth.workspace_id;
