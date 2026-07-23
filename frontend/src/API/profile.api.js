import api from "./api";

export const updateProfile = (formData) => {
  return api.patch("/profile/Profile-photo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateTeachSkills = (teachSkills) => {
  return api.patch("/profile/teach-skills", {
    teachSkills,
  });
};

export const updateLearnSkills = (learnSkills) => {
  return api.patch("/profile/learn-skills", {
    learnSkills,
  });
};

export const updateExperienceLevel = (experienceLevel) => {
  return api.patch("/profile/experience-level", {
    experienceLevel,
  });
};

export const completeOnboarding = () => {
  return api.patch("/profile/complete-onboarding");
};

export const updateSettingsProfile = (formData) => {
  return api.patch("/profile/settings", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const changePassword = (data) => {
  return api.patch("/auth/change-password", data);
};

export const addTeachSkill = (skill) => {
  return api.post("/profile/teach-skill", { skill });
};

export const deleteAccount = () => {
  return api.delete("/profile");
};
