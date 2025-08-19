import api from "../api/client";
import { ApiError } from "../utils/apiError";

export const UserService = {
 getDashboardSummery: async () => {
    try {
      const response = await api.get(`/user/dashboard/summary`);
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to logview podcast",
        false
      );
    }
  },
};
