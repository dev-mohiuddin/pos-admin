// File: src/api/user.js
import { API, baseUrl } from "@/lib/http";

export const loginApi = async (loginData) => {
  try {
    const data = await API.post(`/api/login`, loginData);
    return data.data;
  } catch (error) {
    return error.response.data;
  }
};
