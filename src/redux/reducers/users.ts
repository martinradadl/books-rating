import { createSlice } from "@reduxjs/toolkit";
import actions from "../actions/users";
import type { UserI } from "../../data-structures";

interface UsersState {
  selectedUser: UserI | null;
  status: string;
  error: string;
}

const initialState: UsersState = {
  selectedUser: null,
  status: "idle",
  error: "",
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(actions.getAnonymousUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(actions.getAnonymousUser.fulfilled, (state, action) => {
        state.status = "idle";
        state.selectedUser = action.payload;
      })
      .addCase(actions.getAnonymousUser.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.error.message || "Failed to fetch user";
        state.selectedUser = null;
      });
  },
});

export default usersSlice.reducer;
