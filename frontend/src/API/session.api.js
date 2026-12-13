import api from "./api";

export const createSession = (data) => {
  return api.post("/sessions", data);
};

export const getMySessions = () => {
  return api.get("/sessions");
};

export const acceptSession = (id) => {
  return api.patch(`/sessions/${id}/accept`);
};

export const declineSession = (id) => {
  return api.patch(`/sessions/${id}/decline`);
};

export const cancelSession = (id) => {
  return api.delete(`/sessions/${id}`);
};

export const completeSession = (id) => api.patch(`/sessions/${id}/complete`);
