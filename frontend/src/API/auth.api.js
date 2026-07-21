import api from "./api";

export const registerUser = (userData) => {
  return api.post("/auth/register", userData); //register api in backend
};

export const loginUser = (userData) => {
  return api.post("/auth/login", userData); //login api in backend generate and set new jwt in the frontend
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
};

export const getBrowseUsers = () => {
  return api.get("/users");
};

export const searchUsers = (search) => {
  return api.get("/users", {
    params: {
      search,
    },
  });
};

export const getUserProfile = (id) => {
  return api.get(`/users/${id}`);
};

export const changePassword = (data) => {
  return api.patch("/profile/change-password", data);
};
