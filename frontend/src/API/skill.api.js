import api from "./api";

export const getTopTeachSkills = () => {
  return api.get("/skills/top-teach");
};
