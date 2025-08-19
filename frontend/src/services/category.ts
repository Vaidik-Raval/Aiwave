import api from "../api/client";
import { ApiError } from "../utils/apiError";

export const CategoryService = {
  list: async () => {
    try {
      const response = await api.get("/category/list");
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
};
