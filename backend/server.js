const express = require("express");
const http = require("http"); // ADDED
const { Server } = require("socket.io"); // ADDED
const app = require("./src/app");
const connectDB = require("./src/db/db");
require("dotenv").config();

const Port = process.env.PORT || 5000; // Ensure this matches your frontend API port
connectDB();

// Create HTTP server and attach Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow frontend to connect
    methods: ["GET", "POST"],
  },
});

// Make io accessible in controllers
app.set("io", io);

// Socket.io connection logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join a room named after the user's ID
  socket.on("joinRoom", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Start server
server.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
