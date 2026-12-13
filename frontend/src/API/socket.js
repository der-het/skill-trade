import { io } from "socket.io-client";

// Make sure this matches your backend port!
const SOCKET_URL = "http://localhost:5000";

export const socket = io(SOCKET_URL, {
  autoConnect: false, // We will connect manually when the user opens Messages
});
