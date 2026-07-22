import api from "./api";

export const getDashboardStatistics = () => {
  return api.get("/dashboard/stats");
};
