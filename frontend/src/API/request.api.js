import api from "./api";

// Send Skill Request
export const sendSkillRequest = (data) => {
  return api.post("/requests", data);
};

// Get Sent Requests
export const getSentRequests = () => {
  return api.get("/requests/sent");
};

// Get Received Requests
export const getReceivedRequests = () => {
  return api.get("/requests/received");
};

// Accept Request
export const acceptSkillRequest = (id) => {
  return api.patch(`/requests/${id}/accept`);
};

// Reject Request
export const rejectSkillRequest = (id) => {
  return api.patch(`/requests/${id}/reject`);
};

// Complete Skill Exchange
export const completeSkillExchange = (id) => {
  return api.patch(`/requests/${id}/complete`);
};

// Cancel Request
export const cancelSkillRequest = (id) => {
  return api.delete(`/requests/${id}`);
};

// Get Contact Details
export const getContactDetails = (id) => {
  return api.get(`/requests/${id}/contact`);
};
