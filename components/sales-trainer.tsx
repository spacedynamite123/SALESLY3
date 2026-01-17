"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { useUser } from "@auth0/nextjs-auth0/client"
import { Sidebar } from "./sidebar"
import { OnboardingPage, type OnboardingData } from "./pages/onboarding-page"
import { DashboardPage } from "./pages/dashboard-page"
import { ProblemWorkspace } from "./pages/problem-workspace"
import { LeaderboardPage } from "./pages/leaderboard-page"
import { ProfilePage } from "./pages/profile-page"
import { LandingPage } from "./pages/landing-page"

export type PageType = "landing" | "onboarding" | "dashboard" | "problem" | "leaderboard" | "profile"
export type SimulationState = "idle" | "recording" | "feedback"

export interface Problem {
  id: string
  title: string
  difficulty: "Easy" | "Medium" | "Hard"
  objectionType: string
  acceptanceRate: number
  status: "solved" | "attempted" | "todo"
  industry: string
}

export function SalesTrainer() {
  const router = useRouter()
  const { user, isLoading, error } = useUser()
  const [currentPage, setCurrentPage] = useState<PageType>("dashboard")
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [userProfile, setUserProfile] = useState<OnboardingData | null>(null)
  const [sessionOnboardingComplete, setSessionOnboardingComplete] = useState(false)

  // Load user profile data from Auth0 metadata when user is available
  useEffect(() => {
    if (user && user.app_metadata?.onboardingData && !userProfile) {
      setUserProfile(user.app_metadata.onboardingData as OnboardingData)
    }
  }, [user, userProfile])

  // Log errors if any
  useEffect(() => {
    if (error) {
      console.error("Auth0 error:", error)
    }
  }, [error])

  const handleSolveProblem = (problem: Problem) => {
    setSelectedProblem(problem)
    setCurrentPage("problem")
  }

  const handleBackToDashboard = () => {
    setCurrentPage("dashboard")
    setSelectedProblem(null)
  }

  const handleFinishOnboarding = (data: OnboardingData) => {
    setUserProfile(data)
    setSessionOnboardingComplete(true)
    setCurrentPage("dashboard")
    // Note: Updating Auth0 metadata with onboarding_completed flag will be done in OnboardingPage
  }

  const handleProfileUpdate = (data: Partial<OnboardingData>) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, ...data })
    }
  }

  const handleGetStarted = () => {
    // Redirect to Auth0 login (handled by middleware)
    router.push("/auth/login")
  }

  const handleSignIn = () => {
    // Redirect to Auth0 login (handled by middleware)
    router.push("/auth/login")
  }

  // 1. Check loading state first
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-zinc-950 text-white">
        Loading...
      </div>
    )
  }

  // 2. Check authentication - if not authenticated, show landing page
  if (!user) {
    return (
      <div className="min-h-screen w-full bg-[#09090b] text-zinc-100">
        <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />
      </div>
    )
  }

  // 3. User is authenticated - check onboarding status
  const isOnboarded = (user.app_metadata?.onboarding_completed as boolean) || sessionOnboardingComplete

  if (isOnboarded) {
    // User has completed onboarding - show dashboard/app interface
    return (
      <div className="flex h-screen w-full overflow-hidden bg-[#09090b] text-zinc-100">
        {/* Sidebar - fixed/sticky */}
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} userProfile={userProfile} />

        {/* Main Content - flex-1 with h-screen and overflow-y-auto for internal scrolling */}
        <main className="flex-1 h-screen overflow-y-auto">
          <AnimatePresence mode="wait">
            {currentPage === "dashboard" && (
              <PageWrapper key="dashboard">
                <DashboardPage onSolveProblem={handleSolveProblem} onboardingData={userProfile} />
              </PageWrapper>
            )}
            {currentPage === "problem" && selectedProblem && (
              <PageWrapper key="problem">
                <ProblemWorkspace problem={selectedProblem} onBack={handleBackToDashboard} />
              </PageWrapper>
            )}
            {currentPage === "leaderboard" && (
              <PageWrapper key="leaderboard">
                <LeaderboardPage userProfile={userProfile} />
              </PageWrapper>
            )}
            {currentPage === "profile" && (
              <PageWrapper key="profile">
                <ProfilePage userProfile={userProfile} onProfileUpdate={handleProfileUpdate} />
              </PageWrapper>
            )}
          </AnimatePresence>
        </main>
      </div>
    )
  } else {
    // User hasn't completed onboarding - show onboarding wizard
    return (
      <div className="min-h-screen w-full overflow-y-auto bg-[#09090b] text-zinc-100">
        <AnimatePresence mode="wait">
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="min-h-screen"
          >
            <OnboardingPage onFinish={handleFinishOnboarding} />
          </motion.div>
        </AnimatePresence>
      </div>
    )
  }
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="min-h-full"
    >
      {children}
    </motion.div>
  )
}
