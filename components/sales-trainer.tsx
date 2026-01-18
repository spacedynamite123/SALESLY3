"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useUser } from "@auth0/nextjs-auth0/client"
import { Sidebar } from "./sidebar"
import type { OnboardingData } from "./pages/onboarding-page"
import { DashboardPage } from "./pages/dashboard-page"
import { ProblemWorkspace } from "./pages/problem-workspace"
import { LeaderboardPage } from "./pages/leaderboard-page"
import { ProfilePage } from "./pages/profile-page"
import { SettingsPage } from "./pages/settings-page"

export type PageType = "dashboard" | "problem" | "leaderboard" | "profile" | "settings"
export type SimulationState = "idle" | "reading" | "recording" | "review" | "feedback"

export interface Problem {
  id: string
  title: string
  difficulty: "Easy" | "Medium" | "Hard"
  objectionType: string
  acceptanceRate: number
  status: "solved" | "attempted" | "todo"
  industry: string
  personalizedScenario?: string
  personalizedQuestion?: string
  readingTime?: number
}

export function SalesTrainer() {
  const { user } = useUser()
  const [currentPage, setCurrentPage] = useState<PageType>("dashboard")
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [userProfile, setUserProfile] = useState<OnboardingData | null>(null)

  // Load user profile data from Auth0 metadata when user is available
  useEffect(() => {
    if (user && user.app_metadata?.onboardingData && !userProfile) {
      setUserProfile(user.app_metadata.onboardingData as OnboardingData)
    }
  }, [user, userProfile])

  const handleSolveProblem = (problem: Problem) => {
    setSelectedProblem(problem)
    setCurrentPage("problem")
  }

  const handleBackToDashboard = () => {
    setCurrentPage("dashboard")
    setSelectedProblem(null)
  }

  const handleProfileUpdate = (data: Partial<OnboardingData>) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, ...data })
    }
  }

  // Dashboard/app interface - assumes user is authenticated and onboarded (enforced by route protection)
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
            {currentPage === "settings" && (
              <PageWrapper key="settings">
                <SettingsPage />
              </PageWrapper>
            )}
          </AnimatePresence>
        </main>
      </div>
    )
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
