import axios from "axios";
import { beforeEach, describe, it, vi, expect } from "vitest";
import actions from "../redux/actions/users";
import { configureStore } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "../redux/store";
import usersReducer from "../redux/reducers/users";
import { fakeUser } from "./fake-data/user";

vi.mock("axios");

describe("User Actions", () => {
  describe("getAnonymousUser", () => {
    let store: ReturnType<typeof configureStore>;
    let dispatch: AppDispatch;

    beforeEach(() => {
      vi.resetAllMocks();

      store = configureStore({
        reducer: {
          users: usersReducer,
        },
      });

      dispatch = store.dispatch;
    });

    it("should throw error message when status is not 200 and set selecterUser to null", async () => {
      vi.mocked(axios.get).mockRejectedValueOnce(
        new Error("Failed to fetch user")
      );

      await dispatch(actions.getAnonymousUser());

      const state = store.getState() as RootState;
      const usersState = state.users;

      expect(usersState.status).toBe("idle");
      expect(usersState.selectedUser).toEqual(null);
      expect(usersState.error).toBe("Failed to fetch user");
    });

    it("should return selected user when status is 200", async () => {
      vi.mocked(axios.get).mockResolvedValueOnce({
        status: 200,
        data: fakeUser,
      });

      await dispatch(actions.getAnonymousUser());

      const state = store.getState() as RootState;
      const usersState = state.users;

      expect(usersState.status).toBe("idle");
      expect(usersState.selectedUser).toEqual(fakeUser);
      expect(usersState.error).toBe("");
    });
  });
});
