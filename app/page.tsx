"use client"

import { useRouter } from "next/navigation"
import { LandingPage } from "@/components/pages/landing-page"

export default function Home() {
  const router = useRouter()

  const handleSignIn = () => {
    // Redirect to Auth0 login, which will redirect to /dashboard after authentication
    router.push("/api/auth/login?returnTo=/dashboard")
  }

  const handleGetStarted = () => {
    // Same as Sign In - redirect to Auth0 login
    router.push("/api/auth/login?returnTo=/dashboard")
  }

  // Always show Landing Page at root route
  return (
    <main className="dark min-h-screen w-full">
      <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />
    </main>
  )
}