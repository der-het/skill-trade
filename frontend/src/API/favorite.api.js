import api from "./api";

export const getFavoriteUsers = () => {
  return api.get("/users/favorites");
};

export const addFavoriteUser = (userId) => {
  return api.post(`/users/${userId}/favorite`);
};

export const removeFavoriteUser = (userId) => {
  return api.delete(`/users/${userId}/favorite`);
};
