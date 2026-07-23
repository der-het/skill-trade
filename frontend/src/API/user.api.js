import api from "./api";

// Get all users (Browse Skills)
export const getAllUsers = () => {
  return api.get("/users");
};

// Get single user profile
export const getUserProfile = (id) => {
  return api.get(`/users/${id}`);
};
