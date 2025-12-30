# Vercel Deployment Guide

This guide explains how to deploy your Privasimu application to Vercel with Express backend support.

## Prerequisites

1. A Vercel account (sign up at https://vercel.com)
2. Firebase service account key (as JSON)

## Setup Steps

### 1. Environment Variables

In your Vercel project settings, add the following environment variables:

- `FIREBASE_SERVICE_ACCOUNT_KEY`: Your Firebase service account JSON as a string (minified)
  - To get this: Copy the entire contents of `backend/serviceAccountKey.json` and minify it, or set it as a single-line JSON string
  - Example: `{"type":"service_account","project_id":"your-project",...}`

- `NODE_ENV`: Set to `production`

### 2. Project Structure

The project is configured as follows:
- **Frontend**: Next.js app in `/frontend` directory
- **Backend**: Express API wrapped as serverless function in `/api/index.js`
- **Routes**: 
  - `/api/*` → Express backend (serverless function)
  - `/*` → Next.js frontend

### 3. Deploy to Vercel

#### Option A: Using Vercel CLI

```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Deploy
vercel

# Follow the prompts, then deploy to production
vercel --prod
```

#### Option B: Using GitHub Integration

1. Push your code to GitHub
2. Import the repository in Vercel dashboard
3. Vercel will automatically detect the configuration
4. Add environment variables in project settings
5. Deploy

### 4. Important Notes

#### Scheduler/Cron Jobs
The Express scheduler (cron jobs) is **disabled** in serverless mode because:
- Serverless functions are stateless and don't run continuously
- Cron jobs require a persistent process

**Solution**: Use Vercel Cron Jobs (Beta) or external cron service:
- Set up Vercel Cron Jobs in `vercel.json` to call your API endpoints
- Or use services like EasyCron, Cron-job.org, or GitHub Actions

#### Firebase Service Account
- **Never commit** `serviceAccountKey.json` to git (it's in `.gitignore`)
- Use the `FIREBASE_SERVICE_ACCOUNT_KEY` environment variable in Vercel
- The code automatically detects and uses environment variables in production

#### API Routes
All Express routes are accessible at `/api/*`:
- `/api/health` - Health check
- `/api/regulations` - Regulations endpoints
- `/api/users` - User endpoints
- `/api/statistics` - Statistics endpoints
- `/api/deadlines` - Deadline endpoints

### 5. Testing Deployment

After deployment, test these endpoints:
1. Frontend: `https://your-project.vercel.app`
2. API Health: `https://your-project.vercel.app/api/health`
3. API Test: `https://your-project.vercel.app/api/debug/test`

### 6. Troubleshooting

#### Build Fails
- Ensure all dependencies are in `package.json` (root or backend)
- Check that Node.js version is compatible (>=16.0.0)

#### API Routes Return 404
- Verify `vercel.json` routes configuration
- Check that `/api/index.js` exists and exports correctly

#### Firebase Connection Errors
- Verify `FIREBASE_SERVICE_ACCOUNT_KEY` is set correctly in Vercel
- Check that the JSON is valid and properly escaped
- Ensure Firebase project has Firestore enabled

#### Function Timeout
- Default timeout is 10 seconds
- Increased to 30 seconds in `vercel.json` for API routes
- For longer operations, consider breaking into smaller functions

## Local Development

For local development, the Express server runs normally:
```bash
cd backend
npm install
npm run dev
```

The frontend proxy will use `http://localhost:4000` when `NEXT_PUBLIC_BACKEND_URL` is not set.

## Production vs Development

- **Development**: Express runs as a persistent server with scheduler enabled
- **Production (Vercel)**: Express runs as serverless functions, scheduler disabled

The code automatically detects the environment using `VERCEL` environment variable.

