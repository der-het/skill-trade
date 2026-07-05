const express = require("express");
const cors = require("cors");
const app = express();
const authRoutes = require("./routes/auth.routes");

// Middleware to parse JSON requests
app.use(express.json());
app.use(cors());
app.use("/api/auth", authRoutes);
module.exports = app;
