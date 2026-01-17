"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Mail, Briefcase, Building2, TrendingUp, Award, Target, Calendar, Package, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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

const achievements = [
  {
    icon: "🔥",
    title: "30 Day Streak",
    description: "Practice for 30 consecutive days",
    progress: 40,
    unlocked: false,
  },
  { icon: "🎯", title: "Perfect Score", description: "Get 100% on any problem", progress: 100, unlocked: true },
  { icon: "💎", title: "Diamond Closer", description: "Solve 50 hard problems", progress: 68, unlocked: false },
  {
    icon: "⚡",
    title: "Speed Demon",
    description: "Complete a problem in under 30 seconds",
    progress: 100,
    unlocked: true,
  },
]

const recentActivity = [
  { problem: "It's too expensive", score: 92, date: "Today", difficulty: "Hard" },
  { problem: "We need to think about it", score: 85, date: "Yesterday", difficulty: "Easy" },
  { problem: "Your competitor offers more", score: 78, date: "2 days ago", difficulty: "Hard" },
  { problem: "Send me more information", score: 88, date: "3 days ago", difficulty: "Easy" },
]

export function ProfilePage({ userProfile, onProfileUpdate }: ProfilePageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [profileImage, setProfileImage] = useState<string | null>(userProfile?.profilePicture || null)

  const name = userProfile?.fullName || "Guest User"
  const jobTitle = userProfile?.jobTitle || "Sales Professional"
  const industry = userProfile?.industry
    ? industryLabels[userProfile.industry] || userProfile.industry
    : "Not specified"
  const dealSize = userProfile?.dealSize ? dealSizeLabels[userProfile.dealSize] : "Not specified"
  const profilePicture = profileImage || userProfile?.profilePicture || null
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  // Sync profileImage with userProfile changes
  useEffect(() => {
    setProfileImage(userProfile?.profilePicture || null)
  }, [userProfile?.profilePicture])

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
                <span className="text-zinc-300">{name.toLowerCase().replace(" ", ".")}@company.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building2 className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">{industry}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Briefcase className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">{dealSize}</span>
              </div>
              {userProfile?.productDescription && (
                <div className="flex items-start gap-3 text-sm">
                  <Package className="h-4 w-4 text-zinc-500 mt-0.5" />
                  <span className="text-zinc-300 line-clamp-2">{userProfile.productDescription}</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-zinc-500" />
                <span className="text-zinc-300">Member since Jan 2025</span>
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
              <p className="text-3xl font-bold text-zinc-100">47</p>
              <p className="text-xs text-emerald-400">+8 this week</p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-zinc-500">Average Score</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              <p className="text-3xl font-bold text-emerald-400">84%</p>
              <p className="text-xs text-zinc-500">Top 15% of users</p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-zinc-500">Revenue Saved</span>
                <Award className="h-4 w-4 text-amber-400" />
              </div>
              <p className="text-3xl font-bold text-emerald-400">$142.8K</p>
              <p className="text-xs text-zinc-500">Lifetime value</p>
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
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`rounded-lg border p-3 ${
                    achievement.unlocked ? "border-emerald-500/30 bg-emerald-500/5" : "border-zinc-800 bg-zinc-800/30"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-3">
                    <span className={`text-2xl ${!achievement.unlocked && "grayscale opacity-50"}`}>
                      {achievement.icon}
                    </span>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${achievement.unlocked ? "text-zinc-100" : "text-zinc-400"}`}>
                        {achievement.title}
                      </p>
                      <p className="text-xs text-zinc-500">{achievement.description}</p>
                    </div>
                  </div>
                  {!achievement.unlocked && <Progress value={achievement.progress} className="h-1.5 bg-zinc-700" />}
                </div>
              ))}
            </div>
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
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800">
                    <Target className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-100">{activity.problem}</p>
                    <div className="flex items-center gap-2">
                      <Badge
                        className={`border-0 text-xs ${
                          activity.difficulty === "Easy"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : activity.difficulty === "Medium"
                              ? "bg-amber-500/20 text-amber-400"
                              : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {activity.difficulty}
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
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
