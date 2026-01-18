"use client"

import { Auth0Provider } from "@auth0/nextjs-auth0/client"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <Auth0Provider basePath="/api/auth">{children}</Auth0Provider>
}
