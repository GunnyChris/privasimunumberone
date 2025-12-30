# Vercel 404 Fix Instructions

## Option 1: Set Root Directory in Vercel Dashboard (Recommended)

1. Go to your Vercel project **Settings** → **General**
2. Find **Root Directory** setting
3. Set it to: `frontend`
4. Save and redeploy

**Note:** If you do this, you'll need to move the `api/` folder to `frontend/api/` OR update the API route configuration.

## Option 2: Keep Root at Repo Root

If you want to keep the root at the repo root, make sure:
- The `vercel.json` is properly configured (current setup should work)
- All dependencies are installed correctly
- The build completes successfully

## Check These:

1. **Build Logs**: Check if the build is completing successfully
2. **Function Logs**: Check if API routes are being invoked
3. **Environment Variables**: Make sure `FIREBASE_SERVICE_ACCOUNT_KEY` is set

## Test URLs:

- Frontend: `https://your-project.vercel.app/`
- API Health: `https://your-project.vercel.app/api/health`
- API Test: `https://your-project.vercel.app/api/debug/test`

