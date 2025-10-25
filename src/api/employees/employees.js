import { API, handleRequest } from "@/lib/http";

export const getAllEmployees = (query = "") =>
  handleRequest(() => API.get(`/api/admin/employees${query}`));
export const getSingleEmployees = (id) =>
  handleRequest(() => API.get(`/api/admin/employees/${id}`));
export const createEmployees = (data) =>
  handleRequest(() => API.post(`/api/admin/employees`, data));
export const updateEmployees = (id, data) =>
  handleRequest(() => API.put(`/api/admin/employees/${id}`, data));
export const deleteEmployees = (id) =>
  handleRequest(() => API.delete(`/api/admin/key-contacts/${id}`));
