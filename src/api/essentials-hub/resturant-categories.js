import { API } from "@/lib/http";

export const getAllRestaurantCtg = async () => {
  try {
    const response = await API.get("/api/admin/restaurant-categories");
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

export const getAllRestaurantSubCtg = async () => {
  try {
    const response = await API.get(
      `/api/admin/restaurant-subcategories`
    );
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

export const getSingleCgt = async (id) => {
  try {
    const response = await API.get(`/api/admin/restaurant-categories/${id}`);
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

export const createRestaurantCtg = async (data) => {
  try {
    const response = await API.post(`/api/admin/restaurant-categories`, data);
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

export const updateRestaurantCtg = async (id, data) => {
  try {
    const response = await API.put(`/api/admin/restaurant-categories/${id}`, data);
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

export const deleteRestaurantCtg = async (id) => {
  try {
    const response = await API.delete(`/api/admin/restaurant-categories/${id}`);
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
