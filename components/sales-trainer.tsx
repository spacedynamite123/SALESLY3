"use client"

import type React from "react"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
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
  const [currentPage, setCurrentPage] = useState<PageType>("landing")
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [userProfile, setUserProfile] = useState<OnboardingData | null>(null)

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
    setCurrentPage("dashboard")
  }

  const handleGetStarted = () => {
    setCurrentPage("onboarding")
  }

  const handleSignIn = () => {
    // This will be connected to Auth0 later
    setCurrentPage("onboarding")
  }

  if (currentPage === "landing") {
    return (
      <div className="min-h-screen w-full bg-[#09090b] text-zinc-100">
        <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />
      </div>
    )
  }

  if (currentPage === "onboarding") {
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

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#09090b] text-zinc-100">
      {/* Sidebar - fixed/sticky */}
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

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
              <LeaderboardPage />
            </PageWrapper>
          )}
          {currentPage === "profile" && (
            <PageWrapper key="profile">
              <ProfilePage userProfile={userProfile} />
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
