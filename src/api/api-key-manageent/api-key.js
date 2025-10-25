import { API, handleRequest } from "@/lib/http";

export const getAllApiKeys = (query = "") =>
  handleRequest(() => API.get(`/api/admin/restaurant-api-keys`));
export const getRestaurantWiseKeys = (id) =>
  handleRequest(() => API.get(`/api/admin/restaurants/${id}/api-keys`));
export const getSingleApiKey = (id) =>
  handleRequest(() => API.get(`/api/admin/restaurant-api-keys/${id}`));
export const createNewApiKey = (data) =>
  handleRequest(() => API.post(`/api/admin/restaurant-api-keys`, data));
export const updateApiKey = (id, data) =>
  handleRequest(() => API.put(`/api/admin/restaurant-api-keys/${id}`, data));
export const deleteApiKey = (id) =>
  handleRequest(() => API.delete(`/api/admin/restaurant-api-keys/${id}`));
export const toggleApiKeyStatus = (id, data) =>
  handleRequest(() =>
    API.put(`/api/admin/restaurant-api-keys/${id}/toggle-status`, data)
  );
export const regenerateAApiCredentials = (id, data) =>
  handleRequest(() =>
    API.put(`/api/admin/restaurant-api-keys/${id}/regenerate-credentials`, data)
  );
export const verifyApiCredentials = (data) =>
  handleRequest(() =>
    API.post(`/api/admin/restaurant-api-keys/verify-credentials`, data)
  );
