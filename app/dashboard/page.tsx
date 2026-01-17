"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@auth0/nextjs-auth0/client"
import { SalesTrainer } from "@/components/sales-trainer"
import { OnboardingPage, type OnboardingData } from "@/components/pages/onboarding-page"

export default function DashboardPage() {
  const router = useRouter()
  const { user, isLoading, error } = useUser()
  const [isCheckingDb, setIsCheckingDb] = useState(true)
  const [setupComplete, setSetupComplete] = useState(false)

  // Redirect to landing page if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/")
    }
  }, [user, isLoading, router])

  // EFFECT: Check Supabase for User Profile
  useEffect(() => {
    async function checkSetup() {
      if (!user) {
        setIsCheckingDb(false)
        return
      }

      try {
        // Call our API to see if user exists in DB
        const res = await fetch(`/api/user/check?email=${encodeURIComponent(user.email || "")}`)
        const data = await res.json()
        if (data.exists) {
          setSetupComplete(true)
        }
      } catch (err) {
        console.error("Error checking user setup:", err)
        // Default to false on error - show onboarding
        setSetupComplete(false)
      } finally {
        setIsCheckingDb(false)
      }
    }

    if (user) {
      checkSetup()
    } else {
      setIsCheckingDb(false)
      setSetupComplete(false)
    }
  }, [user])

  // Log errors if any
  useEffect(() => {
    if (error) {
      console.error("Auth0 error:", error)
    }
  }, [error])

  const handleOnboardingComplete = async (data: OnboardingData) => {
    try {
      // Call the onboarding API which will create user in Supabase
      await fetch("/api/user/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ onboardingData: data }),
      })
      setSetupComplete(true)
    } catch (err) {
      console.error("Error completing onboarding:", err)
      // Still set setupComplete to prevent stuck state
      setSetupComplete(true)
    }
  }

  // STATE 1: LOADING (Show Spinner)
  if (isLoading || (user && isCheckingDb)) {
    return (
      <div className="flex items-center justify-center h-screen bg-zinc-950 text-white">
        Loading Salesly...
      </div>
    )
  }

  // STATE 2: NOT AUTHENTICATED - redirect handled in useEffect
  if (!user) {
    return null // Will redirect to landing page
  }

  // STATE 3: LOGGED IN BUT NO SETUP (Show Wizard)
  if (!setupComplete) {
    return (
      <main className="dark min-h-screen w-full bg-[#09090b] text-zinc-100">
        <OnboardingPage onFinish={handleOnboardingComplete} />
      </main>
    )
  }

  // STATE 4: LOGGED IN & SETUP DONE (Show Dashboard)
  return (
    <main className="dark min-h-screen w-full">
      <SalesTrainer />
    </main>
  )
}