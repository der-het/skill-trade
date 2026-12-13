const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const authRoutes = require("./routes/auth.routes");
const profileRoutes = require("./routes/profile.routes");
const userRoutes = require("./routes/user.routes");
const requestRoutes = require("./routes/request.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const adminRoutes = require("./routes/admin.routes");
const skillRoutes = require("./routes/skill.routes");
const messageRoutes = require("./routes/message.routes");
const sessionRoutes = require("./routes/session.routes");
// Middleware to parse JSON requests
// ...

app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
//PREFIX  👇
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/users", userRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/sessions", sessionRoutes);
module.exports = app;
