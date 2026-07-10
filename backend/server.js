const express = require("express");
const app = require("./src/app");
const connectDB = require("./src/db/db");
const env = require("dotenv").config();
Port = process.env.PORT || 3000;
connectDB();
app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});
