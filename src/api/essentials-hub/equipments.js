import { API } from "@/lib/http";

export const getAllEquipment = async () => {
  try {
    const response = await API.get("/api/admin/equipment");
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

export const getSingleEquipment = async (id) => {
  try {
    const response = await API.get(`/api/admin/equipment/${id}`);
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

export const createEquipment = async (data) => {
  try {
    const response = await API.post(`/api/admin/equipment`, data);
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

export const updateEquipment = async (id, data) => {
  try {
    const response = await API.put(`/api/admin/equipment/${id}`, data);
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

export const deleteEquipment = async (id) => {
  try {
    const response = await API.delete(`/api/admin/equipment/${id}`);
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
