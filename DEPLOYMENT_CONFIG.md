# Production Deployment Configuration Guide

This guide will help you configure Auth0 and Vercel for your production deployment at `http://salesly.vercel.app`.

## Step 1: Configure Vercel Environment Variables

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add the following environment variables:

### Required Environment Variables

| Variable Name | Value | Description |
|--------------|-------|-------------|
| `AUTH0_BASE_URL` | `http://salesly.vercel.app` | Your production URL |
| `AUTH0_SECRET` | (generate with `openssl rand -hex 32`) | Secret for encrypting cookies |
| `AUTH0_ISSUER_BASE_URL` | `https://YOUR_AUTH0_DOMAIN.auth0.com` | Your Auth0 domain (e.g., `https://your-tenant.auth0.com`) |
| `AUTH0_CLIENT_ID` | Your Auth0 Client ID | From Auth0 Dashboard → Applications → Your App |
| `AUTH0_CLIENT_SECRET` | Your Auth0 Client Secret | From Auth0 Dashboard → Applications → Your App |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase URL | From Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase Service Role Key | From Supabase Dashboard → Settings → API |
| `OPENROUTER_API_KEY` | `YOUR_OPENROUTER_API_KEY` | Your OpenRouter API key |

### How to Generate AUTH0_SECRET

Run this command in your terminal:
```bash
openssl rand -hex 32
```

Copy the output and use it as the value for `AUTH0_SECRET`.

### Environment Variable Settings

- **Environment**: Select "Production" (and optionally "Preview" and "Development" if you want them for other environments)
- Click **Save** after adding each variable

## Step 2: Configure Auth0 Dashboard

1. Go to [Auth0 Dashboard](https://manage.auth0.com/)
2. Navigate to **Applications** → Select your application
3. Scroll down to the **Settings** section

### Allowed Callback URLs

Add the following URLs (comma-separated):
```
http://salesly.vercel.app/api/auth/callback, http://localhost:3000/api/auth/callback
```

### Allowed Logout URLs

Add the following URLs (comma-separated):
```
http://salesly.vercel.app, http://localhost:3000
```

### Allowed Web Origins

Add the following URLs (comma-separated):
```
http://salesly.vercel.app, http://localhost:3000
```

### Allowed Origins (CORS)

Add the following URLs (comma-separated):
```
http://salesly.vercel.app, http://localhost:3000
```

4. Click **Save Changes** at the bottom of the page

## Step 3: Redeploy Your Application

After configuring both Vercel and Auth0:

1. Go to your Vercel project dashboard
2. Navigate to **Deployments**
3. Click the **⋯** (three dots) menu on the latest deployment
4. Select **Redeploy**
5. Wait for the deployment to complete

## Step 4: Test the Configuration

After redeployment, test the following:

1. **Login Flow**:
   - Visit `http://salesly.vercel.app`
   - Click "Get Started" or "Sign In"
   - You should be redirected to Auth0 login page
   - After logging in, you should be redirected back to `http://salesly.vercel.app/api/auth/callback`
   - Then you should be taken to the dashboard or onboarding page

2. **Logout Flow**:
   - Click logout
   - You should be redirected back to the landing page

3. **API Routes**:
   - Try accessing protected routes (e.g., dashboard, problems)
   - They should work correctly with authentication

## Troubleshooting

### Issue: "Invalid callback URL"

**Solution**: Make sure you've added `http://salesly.vercel.app/api/auth/callback` to the **Allowed Callback URLs** in Auth0 dashboard.

### Issue: "Environment variable not found"

**Solution**: 
- Verify all environment variables are set in Vercel
- Make sure you selected the correct environment (Production)
- Redeploy after adding environment variables

### Issue: "Auth0 secret mismatch"

**Solution**: 
- Ensure `AUTH0_SECRET` in Vercel matches what you're using (or generate a new one)
- The secret should be a random 32-byte hex string

### Issue: "CORS error"

**Solution**: 
- Verify `http://salesly.vercel.app` is in **Allowed Web Origins** and **Allowed Origins (CORS)** in Auth0 dashboard

## Notes

- Keep both `localhost:3000` and `salesly.vercel.app` URLs in Auth0 settings to allow both development and production to work
- Environment variables are automatically available to your Next.js application at build and runtime
- The `@auth0/nextjs-auth0` SDK automatically reads the Auth0 environment variables - no code changes needed in `lib/auth0.ts`
