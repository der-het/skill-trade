const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = require("./src/app");
const connectDB = require("./src/db/db");
require("dotenv").config();

const Port = process.env.PORT || 5000;

// 1. Connect to Database
connectDB();

// 2. Create HTTP server and attach Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Make io accessible in controllers
app.set("io", io);

// 3. Socket.io connection logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Used for real-time chat messages
  socket.on("joinRoom", (userId) => {
    socket.data.userId = userId;
    socket.join(userId);
  });

  // Used for tracking video rooms and starting the timer
  socket.on("joinVideoRoom", ({ sessionId, userId }) => {
    socket.data.userId = userId; // Ensure ID is saved
    socket.join(`video-${sessionId}`);

    // Get all connections in this specific video room
    const clients = io.sockets.adapter.rooms.get(`video-${sessionId}`);

    // Count UNIQUE users, ignoring duplicate ghost connections
    const uniqueUsers = new Set();
    if (clients) {
      for (const clientId of clients) {
        const clientSocket = io.sockets.sockets.get(clientId);
        if (clientSocket && clientSocket.data.userId) {
          uniqueUsers.add(clientSocket.data.userId);
        }
      }
    }

    // ONLY start the timer if there are 2 DIFFERENT users in the room
    if (uniqueUsers.size === 2) {
      io.to(`video-${sessionId}`).emit("startSessionTimer");
    }
  });

  socket.on("leaveVideoRoom", (sessionId) => {
    socket.leave(`video-${sessionId}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// 4. Start the server (Make sure it's server.listen, not app.listen)
server.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
