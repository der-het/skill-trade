import api from "./api";

export const updateProfile = (formData) => {
  return api.patch("/profile/Profile-photo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
