import api from "./api";

export const getDashboardStatistics = () => api.get("/admin/dashboard");

export const getAllUsers = () => api.get("/admin/users");

export const deleteUser = (id) => api.delete(`/admin/users/${id}`);

export const getUsersByCategory = (params) =>
  api.get("/admin/userCat", {
    params,
  });
