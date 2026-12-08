import api from "./api";

// Send a message
export const sendMessage = (receiverId, text) => {
  return api.post("/messages", { receiverId, text });
};

// Get chat history with one specific user
export const getChatHistory = (userId) => {
  return api.get(`/messages/${userId}`);
};

// Get all conversations of the logged-in user
export const getConversations = () => {
  return api.get("/messages/conversations");
};
