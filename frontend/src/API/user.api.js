import api from "./api";

// Get all users (Browse Skills)
export const getAllUsers = () => {
  return api.get("/users");
};

// Get single user profile
export const getUserProfile = (id) => {
  return api.get(`/users/${id}`);
};

// Get favorite users
export const getFavoriteUsers = () => {
  return api.get("/users/favorites");
};

// Add user to favorites
export const addFavoriteUser = (id) => {
  return api.post(`/users/${id}/favorite`);
};

// Remove user from favorites
export const removeFavoriteUser = (id) => {
  return api.delete(`/users/${id}/favorite`);
};
