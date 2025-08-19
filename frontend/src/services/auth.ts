import api from "../api/client";
import { ApiError } from "../utils/apiError";

type UserData = {
  username: string;
  email: string;
  password: string;
};

type LoginData = {
  email: string;
  password: string;
};

type ProfileData = {
  username: string;
  profilePhoto: BinaryType;
};

export const AuthService = {
  register: async (userData: UserData) => {
    try {
      const response = await api.post("/auth/register", userData);
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Registration failed"); // Will show toast
    }
  },

  login: async (credentials: LoginData) => {
    try {
      const response = await api.post("/auth/login", credentials);
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Login failed");
    }
  },
  updateProfile: async (credentials: ProfileData) => {
    try {
      const response = await api.post("/user/update-profile", credentials);
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Login failed");
    }
  },
};
