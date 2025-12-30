// Vercel serverless function wrapper for Express app
// Set VERCEL env var so app knows it's in serverless mode
process.env.VERCEL = "1";

const app = require("../../backend/src/app");

// Export as a serverless function
module.exports = (req, res) => {
  // Preserve the original URL path for Express routing
  // Vercel may modify req.url, so we ensure it includes /api prefix
  const originalUrl = req.url.startsWith('/api') ? req.url : `/api${req.url}`;
  req.url = originalUrl;
  req.originalUrl = originalUrl;
  
  // Handle the request with Express app
  return app(req, res);
};
