const express = require("express");
const cors = require("cors");

const { db } = require("./firebase");
const accessLogger = require("./middleware/accessLogger");

// Import routes
const regulationsRoutes = require("./routes/regulations");
const usersRoutes = require("./routes/users");
const statisticsRoutes = require("./routes/statistics");
const deadlinesRoutes = require("./routes/deadlines");

const app = express();

// Check if running in serverless environment (Vercel)
const isServerless = process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME;

// =========================
// Middleware
// =========================
app.use(cors());
app.use(express.json());
app.use(accessLogger);

// Debug middleware to log all requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// =========================
// HEALTH & DEBUG ROUTES (All prefixed with /api)
// =========================
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Privasimu Backend",
    timestamp: new Date(),
  });
});

app.get("/api/debug/test", (req, res) => {
  res.json({
    success: true,
    message: "Debug test route is working",
    timestamp: new Date(),
  });
});

// =========================
// TEST FIRESTORE CONNECTION
// =========================
app.get("/api/test-firestore", async (req, res) => {
  try {
    const testDoc = await db.collection("test").add({
      message: "Firebase connected!",
      timestamp: new Date(),
    });

    res.json({ success: true, id: testDoc.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =========================
// MAIN API ROUTES (All prefixed with /api)
// =========================
app.use("/api/regulations", regulationsRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/statistics", statisticsRoutes);
app.use("/api/deadlines", deadlinesRoutes);

// =========================
// 404 handler
// =========================
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// =========================
// Error handler
// =========================
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({
    success: false,
    error: err.message || "Internal server error",
  });
});

module.exports = app;