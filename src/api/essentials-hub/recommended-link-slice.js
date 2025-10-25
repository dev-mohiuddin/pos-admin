import { API } from "@/lib/http";

export const getAllRecommendedLink = async () => {
  try {
    const response = await API.get("/api/admin/recommended-links");
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: "failure",
        message: "Something went wrong.",
      }
    );
  }
};

export const createRecommendedLink = async (data) => {
  try {
    const response = await API.post("/api/admin/recommended-links", data);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: "failure",
        message: "Something went wrong.",
      }
    );
  }
};

export const updateRecommendedLink = async (id,data) => {
  try {
    const response = await API.put(`/api/admin/recommended-links/${id}`, data);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: "failure",
        message: "Something went wrong.",
      }
    );
  }
};

export const getSingleRecommendedLink = async (id) => {
  try {
    const response = await API.get(`/api/admin/recommended-links/${id}`);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: "failure",
        message: "Something went wrong.",
      }
    );
  }
};

export const deleteRecommendedLink = async (id) => {
  try {
    const response = await API.delete(`/api/admin/recommended-links/${id}`);
    return response.data;
  } catch (error) {
    return (
      error.response?.data || {
        status: "failure",
        message: "Something went wrong.",
      }
    );
  }
};