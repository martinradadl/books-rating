import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URL } from "../../helpers/env";

const getAnonymousUser = createAsyncThunk(
  "users/getAnonymousUser",
  async () => {
    try {
      const response = await axios.get(`${API_URL}/users/anonymous`);
      return response.data;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error("Failed to fetch user");
    }
  }
);

const usersActions = {
  getAnonymousUser,
};

export default usersActions;
