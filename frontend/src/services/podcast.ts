import api from "../api/client";
import { ApiError } from "../utils/apiError";

export const PodcastService = {
  create: async (formPayload: FormData) => {
    try {
      const response = await api.post("podcast/create", formPayload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to upload podcast"
      );
    }
  },
  home: async (payload: Record<string, any>) => {
    try {
      const response = await api.get("/podcast/home", {
        params: payload,
      });
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  view: async (id: string) => {
    try {
      const response = await api.get("/podcast/view/" + id);
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  my: async () => {
    try {
      const response = await api.get("/podcast/my");
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  like: async (payload: { podcastId: string }) => {
    try {
      const response = await api.post("/podcast/like", payload);
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to upload podcast"
      );
    }
  },
  unlike: async (payload: { podcastId: string }) => {
    try {
      const response = await api.post("/podcast/unlike", payload);
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to upload podcast"
      );
    }
  },
  logView: async (podcastId: string) => {
    try {
      const response = await api.post(`/podcast/${podcastId}/view`);
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to logview podcast",
        false
      );
    }
  },
  suggestedPodcast: async (podcastId: string) => {
    try {
      const response = await api.get(`/podcast/${podcastId}/suggestions`);
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to logview podcast",
        false
      );
    }
  },
  playHistory: async () => {
    try {
      const response = await api.get("/user/play-history");
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  likedPodcast: async () => {
    try {
      const response = await api.get("/user/liked-podcast");
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  getComment: async (podcastId: String) => {
    try {
      const response = await api.get(`/comment/${podcastId}`);
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  addComment: async (payload: {
    podcast_id: string;
    content: string;
    parent_id?: string | null;
  }) => {
    try {
      const response = await api.post("/comment", payload);
      return response.data;
    } catch (error: any) {
      throw new ApiError(error.response?.data?.msg || "Something went wrong");
    }
  },
  searchPodcast: async (q: string) => {
    try {
      const response = await api.get(`/podcast/search?q=${q}`);
      return response.data;
    } catch (error: any) {
      throw new ApiError(
        error.response?.data?.message || "Failed to logview podcast",
        false
      );
    }
  },
};
