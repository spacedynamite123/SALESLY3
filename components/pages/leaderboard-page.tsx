"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Medal, TrendingUp, Users, Globe, Building2, MapPin, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { OnboardingData } from "./onboarding-page"

interface LeaderboardPageProps {
  userProfile?: OnboardingData | null
}

const topUsers = [
  {
    rank: 2,
    name: "Sarah Chen",
    avatar: "/professional-woman-diverse.png",
    points: 284500,
    title: "Enterprise AE",
    badge: "🥈",
  },
  {
    rank: 1,
    name: "Michael Ross",
    avatar: "/professional-man-suit.png",
    points: 312400,
    title: "Senior AE",
    badge: "🥇",
  },
  {
    rank: 3,
    name: "Alex Thompson",
    avatar: "/professional-person.png",
    points: 256800,
    title: "Sales Lead",
    badge: "🥉",
  },
]

const leaderboardData = [
  {
    rank: 4,
    name: "Emma Wilson",
    avatar: "/professional-woman.png",
    points: 234200,
    title: "Account Executive",
    change: 2,
  },
  {
    rank: 5,
    name: "James Liu",
    avatar: "/professional-asian-man.png",
    points: 228900,
    title: "BDR Manager",
    change: -1,
  },
  {
    rank: 6,
    name: "Olivia Brown",
    avatar: "/business-woman.png",
    points: 215600,
    title: "Senior AE",
    change: 0,
  },
  { rank: 7, name: "Daniel Kim", avatar: "/man-korean-professional.jpg", points: 198400, title: "Sales Rep", change: 3 },
  {
    rank: 8,
    name: "Sophie Martin",
    avatar: "/woman-french-professional.jpg",
    points: 187200,
    title: "Enterprise AE",
    change: -2,
  },
  {
    rank: 9,
    name: "Chris Anderson",
    avatar: "/man-business-casual.png",
    points: 176800,
    title: "Account Manager",
    change: 1,
  },
  {
    rank: 10,
    name: "Jessica Taylor",
    avatar: "/woman-sales-professional.jpg",
    points: 165400,
    title: "Sales Lead",
    change: 0,
  },
]

export function LeaderboardPage({ userProfile }: LeaderboardPageProps) {
  const [activeTab, setActiveTab] = useState("global")
  const profilePicture = userProfile?.profilePicture || null
  const initials = userProfile?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "U"

  return (
    <div className="flex h-full flex-col bg-[#09090b]">
      {/* Header */}
      <div className="border-b border-zinc-800 px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20">
            <Trophy className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-zinc-100">Leaderboard</h1>
            <p className="text-sm text-zinc-500">See how you rank against other sales professionals</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-zinc-800 px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="h-auto bg-transparent p-0">
            <TabsTrigger
              value="global"
              className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm text-zinc-400 data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:text-blue-400"
            >
              <Globe className="mr-2 h-4 w-4" />
              Global
            </TabsTrigger>
            <TabsTrigger
              value="industry"
              className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm text-zinc-400 data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:text-blue-400"
            >
              <Building2 className="mr-2 h-4 w-4" />
              My Industry
            </TabsTrigger>
            <TabsTrigger
              value="country"
              className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm text-zinc-400 data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:text-blue-400"
            >
              <MapPin className="mr-2 h-4 w-4" />
              My Country
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        {/* Podium */}
        <div className="mb-10 flex items-end justify-center gap-4">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <Avatar className="mb-3 h-16 w-16 border-4 border-zinc-500">
              {topUsers[0].avatar ? <AvatarImage src={topUsers[0].avatar} /> : null}
              <AvatarFallback className="bg-zinc-800 text-lg">SC</AvatarFallback>
            </Avatar>
            <span className="text-3xl">{topUsers[0].badge}</span>
            <div className="mt-3 w-32 rounded-t-xl bg-gradient-to-b from-zinc-700 to-zinc-800 px-4 pb-4 pt-6 text-center">
              <p className="font-semibold text-zinc-100">{topUsers[0].name}</p>
              <p className="text-xs text-zinc-500">{topUsers[0].title}</p>
              <p className="mt-2 text-sm font-bold text-emerald-400">${(topUsers[0].points / 1000).toFixed(1)}K</p>
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <Avatar className="mb-3 h-20 w-20 border-4 border-amber-500">
                {topUsers[1].avatar ? <AvatarImage src={topUsers[1].avatar} /> : null}
                <AvatarFallback className="bg-zinc-800 text-xl">MR</AvatarFallback>
              </Avatar>
              <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-amber-500">
                <Medal className="h-4 w-4 text-white" />
              </div>
            </div>
            <span className="text-4xl">{topUsers[1].badge}</span>
            <div className="mt-3 w-36 rounded-t-xl bg-gradient-to-b from-amber-500/30 to-amber-500/10 px-4 pb-4 pt-8 text-center border-t-2 border-amber-500">
              <p className="font-semibold text-zinc-100">{topUsers[1].name}</p>
              <p className="text-xs text-zinc-400">{topUsers[1].title}</p>
              <p className="mt-2 text-lg font-bold text-emerald-400">${(topUsers[1].points / 1000).toFixed(1)}K</p>
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <Avatar className="mb-3 h-14 w-14 border-4 border-amber-700">
              {topUsers[2].avatar ? <AvatarImage src={topUsers[2].avatar} /> : null}
              <AvatarFallback className="bg-zinc-800">AT</AvatarFallback>
            </Avatar>
            <span className="text-2xl">{topUsers[2].badge}</span>
            <div className="mt-3 w-28 rounded-t-xl bg-gradient-to-b from-amber-900/50 to-amber-900/20 px-4 pb-4 pt-4 text-center">
              <p className="text-sm font-semibold text-zinc-100">{topUsers[2].name}</p>
              <p className="text-xs text-zinc-500">{topUsers[2].title}</p>
              <p className="mt-2 text-sm font-bold text-emerald-400">${(topUsers[2].points / 1000).toFixed(1)}K</p>
            </div>
          </motion.div>
        </div>

        {/* Leaderboard Table */}
        <div className="rounded-xl border border-zinc-800 bg-[#18181b] overflow-hidden">
          <div className="grid grid-cols-12 gap-4 border-b border-zinc-800 bg-[#0f0f0f] px-6 py-3 text-xs font-medium uppercase tracking-wider text-zinc-500">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">User</div>
            <div className="col-span-3">Revenue Saved</div>
            <div className="col-span-3">Change</div>
          </div>

          <div className="divide-y divide-zinc-800">
            {leaderboardData.map((user, index) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-zinc-800/50 transition-colors"
              >
                <div className="col-span-1">
                  <span className="font-mono text-lg font-semibold text-zinc-400">{user.rank}</span>
                </div>
                <div className="col-span-5 flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-zinc-700">
                    {user.avatar ? <AvatarImage src={user.avatar} /> : null}
                    <AvatarFallback className="bg-zinc-800 text-xs">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-zinc-100">{user.name}</p>
                    <p className="text-xs text-zinc-500">{user.title}</p>
                  </div>
                </div>
                <div className="col-span-3">
                  <span className="text-lg font-semibold text-emerald-400">${(user.points / 1000).toFixed(1)}K</span>
                </div>
                <div className="col-span-3">
                  {user.change > 0 ? (
                    <span className="flex items-center gap-1 text-sm text-emerald-400">
                      <TrendingUp className="h-4 w-4" />+{user.change}
                    </span>
                  ) : user.change < 0 ? (
                    <span className="flex items-center gap-1 text-sm text-red-400">
                      <TrendingUp className="h-4 w-4 rotate-180" />
                      {user.change}
                    </span>
                  ) : (
                    <span className="text-sm text-zinc-500">—</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Your Position */}
        <div className="mt-6 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-10 w-10 border-2 border-blue-500/30">
                {profilePicture ? (
                  <AvatarImage src={profilePicture} />
                ) : null}
                <AvatarFallback className="bg-blue-500/20 text-blue-400">
                  {profilePicture ? initials : <User className="h-5 w-5" />}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-zinc-400">Your Position</p>
                <p className="text-xl font-bold text-zinc-100">#42 of 12,847</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-400">Revenue Saved</p>
              <p className="text-xl font-bold text-emerald-400">$142.8K</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
