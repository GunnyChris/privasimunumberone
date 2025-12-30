const admin = require("firebase-admin");

if (!admin.apps.length) {
  // Support both environment variables (for Vercel) and local file (for development)
  let credential;
  
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    // Use environment variable (for Vercel/production)
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    credential = admin.credential.cert(serviceAccount);
  } else {
    // Use local file (for development)
    try {
      const serviceAccount = require('../../serviceAccountKey.json');
      credential = admin.credential.cert(serviceAccount);
    } catch (error) {
      console.error("Firebase initialization error:", error.message);
      throw new Error("Firebase service account not configured. Set FIREBASE_SERVICE_ACCOUNT_KEY environment variable or provide serviceAccountKey.json");
    }
  }

  admin.initializeApp({
    credential: credential,
  });
}

const db = admin.firestore();

module.exports = { admin, db };

