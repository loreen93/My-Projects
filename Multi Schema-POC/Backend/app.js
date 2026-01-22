// /app.js
const express = require("express");
const userRoutes = require("./routes/userRoutes");
const tenantLoggerMiddleware = require("./middleware/tenantLoggerMiddleware");

const app = express();

app.use(tenantLoggerMiddleware); 
app.use(express.json());
app.use("/userApi", userRoutes);

app.get("/", (req, res) => {
  req.logger.info("Root endpoint accessed");
  res.send("Multi-Tenant POC is running");
});

module.exports = app;
