const app = require("./app");
const scheduler = require("./services/scheduler");

// Check if running in serverless environment (Vercel)
const isServerless = process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME;

const PORT = process.env.PORT || 4000;

// Only start server if not in serverless mode
if (!isServerless) {
  // Start the server
  app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
    
    // Start scheduled jobs (only in non-serverless mode)
    scheduler.start();
  });

  // Graceful shutdown
  process.on("SIGTERM", () => {
    console.log("SIGTERM received, shutting down gracefully...");
    scheduler.stop();
    process.exit(0);
  });

  process.on("SIGINT", () => {
    console.log("SIGINT received, shutting down gracefully...");
    scheduler.stop();
    process.exit(0);
  });
} else {
  console.log("Running in serverless mode - scheduler disabled");
}
