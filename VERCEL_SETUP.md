# Vercel Setup Instructions - IMPORTANT

## Step 1: Set Root Directory in Vercel Dashboard

1. Go to your Vercel project → **Settings** → **General**
2. Find **Root Directory** setting
3. Set it to: `frontend`
4. Click **Save**

## Step 2: Redeploy

After setting the Root Directory, trigger a new deployment:
- Either push a new commit, or
- Go to **Deployments** tab and click **Redeploy** on the latest deployment

## Why This Fixes the 404

- The Next.js app is in the `frontend/` directory
- Vercel needs to know this is the root of your application
- Setting Root Directory to `frontend` tells Vercel where to find your Next.js app
- The API routes are now at `frontend/api/index.js` so they're accessible too

## Project Structure After Changes

```
Privasimu/
├── frontend/          ← Root Directory (set in Vercel)
│   ├── api/           ← API serverless function
│   │   └── index.js
│   ├── pages/         ← Next.js pages
│   ├── components/    ← React components
│   └── package.json
├── backend/           ← Express backend code
│   └── src/
└── vercel.json        ← Vercel config (at repo root)
```

## Testing After Deployment

1. Frontend: `https://your-project.vercel.app/`
2. API Health: `https://your-project.vercel.app/api/health`
3. API Test: `https://your-project.vercel.app/api/debug/test`

