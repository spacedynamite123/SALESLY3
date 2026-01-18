"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Mail, Briefcase, Building2, TrendingUp, Award, Target, Calendar, Package, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useUser } from "@auth0/nextjs-auth0/client"
import type { OnboardingData } from "./onboarding-page"

interface ProfilePageProps {
  userProfile: OnboardingData | null
  onProfileUpdate?: (data: Partial<OnboardingData>) => void
}

const industryLabels: Record<string, string> = {
  saas: "SaaS",
  "real-estate": "Real Estate",
  fintech: "FinTech / Wealth Management",
  cybersecurity: "Cybersecurity",
  "medical-devices": "Medical Devices",
  logistics: "Logistics",
  "marketing-agency": "Marketing Agency",
  solar: "Solar / Renewables",
  consulting: "Consulting",
  edtech: "EdTech",
  insurance: "Insurance",
  manufacturing: "Manufacturing",
}

const dealSizeLabels: Record<string, string> = {
  high: "High Ticket ($10k+)",
  mid: "Mid Market",
  low: "Low Ticket / Transactional",
}

interface ProfileData {
  profile: {
    full_name: string | null
    email: string | null
    profile_picture: string | null
    industry: string | null
    product_description: string | null
    created_at: string | null
    member_since: string
    job_title: string | null
    deal_size: string | null
    country: string | null
  }
  stats: {
    total_points: number
    average_grade: number
  }
  achievements: Array<{
    icon: string
    label: string
    description: string
    unlocked: boolean
  }>
}

interface DashboardData {
  profile: {
    full_name: string | null
    job_title: string | null
    industry: string | null
    deal_size: string | null
    profile_picture: string | null
  }
  stats: {
    average_grade: number
    problems_solved: number
  }
  recentActivity: Array<{
    id: string
    problem_id: string
    score: number
    created_at: string
    date: string
    problem: {
      title: string
      difficulty: string
    }
  }>
}

export function ProfilePage({ userProfile, onProfileUpdate }: ProfilePageProps) {
  const { user: auth0User } = useUser()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [profileData, setProfileData] = useState<ProfileData | null>(null)
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [isLoadingProfile, setIsLoadingProfile] = useState(true)
  const [isLoadingStats, setIsLoadingStats] = useState(true)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [statsError, setStatsError] = useState<string | null>(null)

  // Fetch profile data
  useEffect(() => {
    async function fetchProfileData() {
      try {
        setIsLoadingProfile(true)
        setProfileError(null)
        const response = await fetch('/api/user/profile')
        
        if (!response.ok) {
          throw new Error('Failed to fetch profile data')
        }

        const data = await response.json()
        setProfileData(data)
        // Set profile image from API data
        setProfileImage(data.profile.profile_picture || null)
      } catch (err) {
        console.error('Error fetching profile data:', err)
        setProfileError(err instanceof Error ? err.message : 'Failed to load profile')
      } finally {
        setIsLoadingProfile(false)
      }
    }

    fetchProfileData()
  }, [])

  // Get display values from profile data or fallbacks
  const name = profileData?.profile.full_name || "N/A"
  const jobTitle = profileData?.profile.job_title || "N/A"
  const email = profileData?.profile.email || "N/A"
  const industry = profileData?.profile.industry
    ? industryLabels[profileData.profile.industry] || profileData.profile.industry
    : "N/A"
  const dealSize = profileData?.profile.deal_size
    ? dealSizeLabels[profileData.profile.deal_size] || profileData.profile.deal_size
    : "N/A"
  const profilePicture = profileImage || profileData?.profile.profile_picture || auth0User?.picture || null
  const productDescription = profileData?.profile.product_description || null
  const memberSince = profileData?.profile.member_since || "N/A"
  
  const initials = name !== "N/A"
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : ""


  // Fetch dashboard data (stats and recent activity)
  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setIsLoadingStats(true)
        setStatsError(null)
        const response = await fetch('/api/user/dashboard-data')
        
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data')
        }

        const data = await response.json()
        setDashboardData(data)
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setStatsError(err instanceof Error ? err.message : 'Failed to load stats')
      } finally {
        setIsLoadingStats(false)
      }
    }

    fetchDashboardData()
  }, [])

  const handlePhotoClick = () => {
    fileInputRef.current?.click()
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Revoke old URL if exists
      if (profileImage && profileImage.startsWith("blob:")) {
        URL.revokeObjectURL(profileImage)
      }
      const objectUrl = URL.createObjectURL(file)
      setProfileImage(objectUrl)
      // Notify parent of the update
      if (onProfileUpdate) {
        onProfileUpdate({ profilePicture: objectUrl })
      }
    }
  }

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      if (profileImage && profileImage.startsWith("blob:")) {
        URL.revokeObjectURL(profileImage)
      }
    }
  }, [profileImage])

  return (
    <div className="flex h-full flex-col bg-[#09090b]">
      {/* Header */}
      <div className="border-b border-zinc-800 px-8 py-6">
        <h1 className="text-2xl font-semibold text-zinc-100">Profile</h1>
        <p className="mt-1 text-sm text-zinc-500">Manage your account and track your progress</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Card - Now displays actual user data */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-zinc-800 bg-[#18181b] p-6"
          >
            <div className="mb-6 flex items-center gap-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button onClick={handlePhotoClick} className="cursor-pointer">
                <Avatar className="h-20 w-20 border-4 border-emerald-500/30">
                  {profilePicture ? (
                    <AvatarImage src={profilePicture} />
                  ) : null}
                  <AvatarFallback className="bg-zinc-800 text-2xl">
                    {profilePicture ? initials : <User className="h-10 w-10 text-zinc-400" />}
                  </AvatarFallback>
                </Avatar>
              </button>
              <div>
                <h2 className="text-xl font-semibold text-zinc-100">{name}</h2>
                <p className="text-sm text-zinc-500">{jobTitle}</p>
                <Badge className="mt-2 bg-emerald-500/20 text-emerald-400 border-0">Pro Member</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">{email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building2 className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">{industry}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Briefcase className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">{dealSize}</span>
              </div>
              {productDescription && (
                <div className="flex items-start gap-3 text-sm">
                  <Package className="h-4 w-4 text-zinc-500 mt-0.5" />
                  <span className="text-zinc-300 line-clamp-2">{productDescription}</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">{memberSince}</span>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-zinc-500">Problems Solved</span>
                <Target className="h-4 w-4 text-blue-400" />
              </div>
              {isLoadingStats ? (
                <p className="text-3xl font-bold text-zinc-100">...</p>
              ) : statsError ? (
                <p className="text-sm text-red-400">Error</p>
              ) : (
                <>
                  <p className="text-3xl font-bold text-zinc-100">{dashboardData?.stats.problems_solved || 0}</p>
                  <p className="text-xs text-emerald-400">Keep practicing!</p>
                </>
              )}
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-zinc-500">Average Score</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              {isLoadingStats ? (
                <p className="text-3xl font-bold text-emerald-400">...</p>
              ) : statsError ? (
                <p className="text-sm text-red-400">Error</p>
              ) : (
                <>
                  <p className="text-3xl font-bold text-emerald-400">
                    {((dashboardData?.stats.average_grade || 0) * 100).toFixed(0)}%
                  </p>
                  <p className="text-xs text-zinc-500">Your average grade</p>
                </>
              )}
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-zinc-500">Total Points</span>
                <Award className="h-4 w-4 text-amber-400" />
              </div>
              {isLoadingStats ? (
                <p className="text-3xl font-bold text-emerald-400">...</p>
              ) : statsError ? (
                <p className="text-sm text-red-400">Error</p>
              ) : (
                <>
                  <p className="text-3xl font-bold text-emerald-400">
                    {dashboardData?.stats.problems_solved ? (dashboardData.stats.problems_solved * 100).toLocaleString() : 0}
                  </p>
                  <p className="text-xs text-zinc-500">Total points earned</p>
                </>
              )}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-zinc-800 bg-[#18181b] p-6"
          >
            <h3 className="mb-4 font-semibold text-zinc-100">Achievements</h3>
            {isLoadingProfile ? (
              <div className="text-center text-zinc-400 py-4">Loading achievements...</div>
            ) : profileError ? (
              <div className="text-center text-red-400 py-4">Error loading achievements</div>
            ) : profileData?.achievements && profileData.achievements.filter(a => a.unlocked).length > 0 ? (
              <div className="space-y-4">
                {profileData.achievements
                  .filter((achievement) => achievement.unlocked)
                  .map((achievement, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-zinc-100">
                            {achievement.label}
                          </p>
                          <p className="text-xs text-zinc-500">{achievement.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center text-zinc-400 py-4">No achievements unlocked yet</div>
            )}
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 rounded-xl border border-zinc-800 bg-[#18181b] overflow-hidden"
        >
          <div className="border-b border-zinc-800 px-6 py-4">
            <h3 className="font-semibold text-zinc-100">Recent Activity</h3>
          </div>
          <div className="divide-y divide-zinc-800">
            {isLoadingStats ? (
              <div className="px-6 py-8 text-center text-zinc-400">Loading recent activity...</div>
            ) : statsError ? (
              <div className="px-6 py-8 text-center text-red-400">Error loading activity</div>
            ) : dashboardData?.recentActivity && dashboardData.recentActivity.length > 0 ? (
              dashboardData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800">
                      <Target className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-100">{activity.problem.title}</p>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={`border-0 text-xs ${
                            activity.problem.difficulty === "Easy"
                              ? "bg-emerald-500/20 text-emerald-400"
                              : activity.problem.difficulty === "Medium"
                                ? "bg-amber-500/20 text-amber-400"
                                : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {activity.problem.difficulty}
                        </Badge>
                        <span className="text-xs text-zinc-500">{activity.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-lg font-semibold ${activity.score >= 85 ? "text-emerald-400" : "text-amber-400"}`}
                    >
                      {activity.score}%
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-6 py-8 text-center text-zinc-400">No recent activity</div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
