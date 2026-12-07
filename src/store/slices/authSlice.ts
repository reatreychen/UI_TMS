import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  authService,
  User,
  LoginPayload,
  RegisterPayload,
  DemoRole,
  AuthResponseData,
} from "../../services/authService";
import type { RootState } from "../store";

export type RoleName = "admin" | "agent" | "customer" | "unknown";

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
}

const getInitialTokens = () => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    const refresh = localStorage.getItem("refreshToken");
    const cachedUser = localStorage.getItem("user");
    let user: User | null = null;
    if (cachedUser) {
      try {
        user = JSON.parse(cachedUser);
      } catch (_) {}
    }
    return {
      accessToken: token,
      refreshToken: refresh,
      user,
      isAuthenticated: Boolean(token),
    };
  }
  return {
    accessToken: null,
    refreshToken: null,
    user: null,
    isAuthenticated: false,
  };
};

const initialTokens = getInitialTokens();

const initialState: AuthState = {
  user: initialTokens.user,
  accessToken: initialTokens.accessToken,
  refreshToken: initialTokens.refreshToken,
  isAuthenticated: initialTokens.isAuthenticated,
  isLoading: false,
  isInitialized: false,
  error: null,
};

function persistSession(data: AuthResponseData): User {
  if (typeof window !== "undefined") {
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    localStorage.setItem("user", JSON.stringify(data.user));
  }
  return data.user;
}

export const loginThunk = createAsyncThunk<
  User,
  LoginPayload,
  { rejectValue: string }
>("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const response = await authService.login(payload);
    return persistSession(response.data);
  } catch (err: any) {
    const msg =
      err.response?.data?.message || err.message || "Failed to log in";
    return rejectWithValue(msg);
  }
});

export const demoLoginThunk = createAsyncThunk<
  User,
  DemoRole,
  { rejectValue: string }
>("auth/demoLogin", async (role, { rejectWithValue }) => {
  try {
    const response = await authService.demoLogin(role);
    return persistSession(response.data);
  } catch (err: any) {
    const msg =
      err.response?.data?.message || err.message || "Failed to sign in with demo account";
    return rejectWithValue(msg);
  }
});

export const registerThunk = createAsyncThunk<
  User,
  RegisterPayload,
  { rejectValue: string }
>("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const response = await authService.register(payload);
    return persistSession(response.data);
  } catch (err: any) {
    const msg =
      err.response?.data?.message || err.message || "Registration failed";
    return rejectWithValue(msg);
  }
});

export const checkAuthThunk = createAsyncThunk<
  User | null,
  void,
  { rejectValue: string }
>("auth/checkAuth", async (_, { rejectWithValue }) => {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem("accessToken");
  if (!token) return null;

  try {
    const res = await authService.getProfile();
    if (res.data) {
      localStorage.setItem("user", JSON.stringify(res.data));
      return res.data;
    }
    return null;
  } catch (err: any) {
    const cachedUser = localStorage.getItem("user");
    if (cachedUser) {
      try {
        return JSON.parse(cachedUser) as User;
      } catch (_) {}
    }
    // Only clear session on explicit 401 (token truly invalid)
    if (err.response?.status === 401) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      return rejectWithValue("Session expired");
    }
    // For other errors (network down etc.), keep existing session
    return rejectWithValue(err.message || "Could not verify session");
  }
});

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(action.payload));
      }
    },
    logout: (state) => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
      }
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.isInitialized = true;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(loginThunk.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(
      loginThunk.fulfilled,
      (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.isInitialized = true;
        state.user = action.payload;
      },
    );
    builder.addCase(loginThunk.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload || "Login failed";
    });

    // Demo Login
    builder.addCase(demoLoginThunk.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(
      demoLoginThunk.fulfilled,
      (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.isInitialized = true;
        state.user = action.payload;
      },
    );
    builder.addCase(demoLoginThunk.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload || "Demo login failed";
    });

    // Register
    builder.addCase(registerThunk.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(
      registerThunk.fulfilled,
      (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.isInitialized = true;
        state.user = action.payload;
      },
    );
    builder.addCase(registerThunk.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload || "Registration failed";
    });

    // Check Auth
    builder.addCase(checkAuthThunk.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(
      checkAuthThunk.fulfilled,
      (state, action: PayloadAction<User | null>) => {
        state.isLoading = false;
        state.isInitialized = true;
        if (action.payload) {
          state.user = action.payload;
          state.isAuthenticated = true;
        } else {
          state.isAuthenticated = false;
        }
      },
    );
    builder.addCase(checkAuthThunk.rejected, (state) => {
      state.isLoading = false;
      state.isInitialized = true;
      // Only clear auth if user wasn't already authenticated via localStorage
      if (!state.user) {
        state.isAuthenticated = false;
      }
    });
  },
});

export const { setUser, logout, clearError } = authSlice.actions;

// Selectors
export const selectAuth = (state: RootState) => state?.auth;
export const selectUser = (state: RootState) => state?.auth?.user ?? null;
export const selectIsAuthenticated = (state: RootState) =>
  Boolean(state?.auth?.isAuthenticated);

export function resolveUserRole(user: User | null | undefined): RoleName {
  if (!user) return "unknown";

  let roleName = "";
  if (typeof user.role === "string") {
    roleName = user.role;
  } else if (user.role && typeof (user.role as any).name === "string") {
    roleName = (user.role as any).name;
  }

  if (roleName) {
    const normalized = roleName.toLowerCase();
    if (normalized.includes("admin") || normalized.includes("super"))
      return "admin";
    if (
      normalized.includes("agent") ||
      normalized.includes("manager") ||
      normalized.includes("specialist") ||
      normalized.includes("engineer")
    )
      return "agent";
    if (normalized.includes("customer") || normalized.includes("user"))
      return "customer";
  }

  // check jobTitle only if no explicit DB role was attached
  if (user.jobTitle && typeof user.jobTitle === "string") {
    const normalizedJob = user.jobTitle.toLowerCase();
    if (
      normalizedJob.includes("admin") ||
      normalizedJob.includes("administrator")
    )
      return "admin";
    if (
      normalizedJob.includes("agent") ||
      normalizedJob.includes("support specialist") ||
      normalizedJob.includes("tier 2")
    )
      return "agent";
  }

  return "customer";
}

export const selectRoleName = (state: RootState): RoleName =>
  resolveUserRole(state?.auth?.user);

export default authSlice.reducer;
