import { Auth0Client } from '@auth0/nextjs-auth0/server';

// Auth0Client reads configuration from environment variables automatically
// Ensure these are set in .env.local:
// AUTH0_DOMAIN (or AUTH0_ISSUER_BASE_URL), AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_SECRET, APP_BASE_URL (or AUTH0_BASE_URL)

// Check if required environment variables are present
const hasRequiredEnvVars = 
  (process.env.AUTH0_DOMAIN || process.env.AUTH0_ISSUER_BASE_URL) &&
  process.env.AUTH0_CLIENT_ID &&
  (process.env.AUTH0_CLIENT_SECRET || process.env.AUTH0_CLIENT_ASSERTION_SIGNING_KEY) &&
  process.env.AUTH0_SECRET &&
  (process.env.AUTH0_BASE_URL || process.env.APP_BASE_URL);

let auth0Instance: Auth0Client | null = null;

if (hasRequiredEnvVars) {
  try {
    auth0Instance = new Auth0Client();
  } catch (error) {
    console.error("Failed to initialize Auth0Client:", error);
  }
} else {
  console.warn("Auth0 environment variables not set. Auth0 features will be disabled. Create .env.local with AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_SECRET, and APP_BASE_URL");
}

// Export a non-null Auth0Client - middleware will check if it's actually configured
export const auth0 = auth0Instance || ({} as Auth0Client);
