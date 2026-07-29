import api from "./api";

export const getDashboardStatistics = () => api.get("/admin/dashboard");

export const getWeeklyRegistrations = () => {
  return api.get("/admin/dashboard/weekly-registrations");
};

export const getRecentActivities = () => {
  return api.get("/admin/recent-activities");
};

export const getAllUsers = () => api.get("/admin/users");

export const deleteUser = (id) => api.delete(`/admin/users/${id}`);

export const getUsersByCategory = (params) =>
  api.get("/admin/userCat", {
    params,
  });
