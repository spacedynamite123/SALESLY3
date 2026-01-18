"use client"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lock, Trophy } from "lucide-react"
import type { Problem } from "../sales-trainer"

interface ProblemPanelProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  problem: Problem
}

export function ProblemPanel({ activeTab, setActiveTab, problem }: ProblemPanelProps) {
  return (
    <div className="flex w-1/2 flex-col border-r border-zinc-800 bg-[#09090b]">
      {/* Header */}
      <div className="border-b border-zinc-800 p-6">
        <div className="mb-3 flex items-center gap-3">
          <h1 className="text-xl font-semibold text-zinc-100">
            {problem.objectionType ? `Objection: "${problem.objectionType}"` : problem.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            className={
              problem.difficulty === "Easy"
                ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border-0"
                : problem.difficulty === "Medium"
                  ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border-0"
                  : "bg-red-500/20 text-red-400 hover:bg-red-500/30 border-0"
            }
          >
            {problem.difficulty}
          </Badge>
          <Badge className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border-0">{problem.industry || "General"}</Badge>
          <Badge className="bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border-0">{problem.objectionType}</Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-1 flex-col">
        <TabsList className="h-auto w-full justify-start rounded-none border-b border-zinc-800 bg-transparent p-0">
          <TabsTrigger
            value="description"
            className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm text-zinc-400 data-[state=active]:border-emerald-500 data-[state=active]:bg-transparent data-[state=active]:text-emerald-400"
          >
            Description
          </TabsTrigger>
          <TabsTrigger
            value="hints"
            className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm text-zinc-400 data-[state=active]:border-emerald-500 data-[state=active]:bg-transparent data-[state=active]:text-emerald-400"
          >
            <Lock className="mr-2 h-3.5 w-3.5" />
            Hints
          </TabsTrigger>
          <TabsTrigger
            value="solutions"
            className="rounded-none border-b-2 border-transparent px-4 py-3 text-sm text-zinc-400 data-[state=active]:border-emerald-500 data-[state=active]:bg-transparent data-[state=active]:text-emerald-400"
          >
            <Trophy className="mr-2 h-3.5 w-3.5" />
            Top Solutions
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-auto">
          <TabsContent value="description" className="m-0 p-6">
            {/* Scenario */}
            <section className="mb-8">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-400">
                <span className="h-px flex-1 bg-zinc-800" />
                Scenario
                <span className="h-px flex-1 bg-zinc-800" />
              </h2>
              <div className="rounded-lg border border-zinc-800 bg-[#18181b] p-5">
                {problem.personalizedScenario ? (
                  <p className="leading-relaxed text-base text-zinc-300 whitespace-pre-wrap">
                    {problem.personalizedScenario}
                  </p>
                ) : (
                  <p className="leading-relaxed text-base text-zinc-300">
                    You are a Senior Account Executive at{" "}
                    <span className="font-medium text-emerald-400">CloudFlow CRM</span>, selling enterprise-level customer
                    relationship management software. You're in the final stages of negotiation with{" "}
                    <span className="font-medium text-amber-400">Sarah Chen</span>, CFO of TechScale Inc., a rapidly
                    growing B2B SaaS company.
                  </p>
                )}
              </div>
            </section>

            {/* Objection/Question */}
            <section>
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-400">
                <span className="h-px flex-1 bg-zinc-800" />
                Objection/Question
                <span className="h-px flex-1 bg-zinc-800" />
              </h2>
              <div className="rounded-lg border border-zinc-800 bg-[#18181b] p-5">
                {problem.personalizedQuestion ? (
                  <p className="text-base italic text-amber-200">
                    "{problem.personalizedQuestion}"
                  </p>
                ) : (
                  <p className="text-base italic text-amber-200">
                    "I've reviewed the proposal with my team, and while we love the product, the $180,000 annual license
                    fee is significantly above our budget. We were expecting something closer to $120,000. Is there any
                    flexibility here?"
                  </p>
                )}
              </div>
            </section>
          </TabsContent>

          <TabsContent value="hints" className="m-0 p-6">
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-full bg-zinc-800 p-4">
                <Lock className="h-8 w-8 text-zinc-500" />
              </div>
              <h3 className="mb-2 text-lg font-medium text-zinc-300">Hints Locked</h3>
              <p className="max-w-sm text-sm text-zinc-500">
                Complete one simulation attempt to unlock hints. This helps you develop your natural problem-solving
                instincts first.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="solutions" className="m-0 p-6">
            <div className="space-y-4">
              {[
                { rank: 1, user: "SalesWizard", score: 98, badge: "🥇" },
                { rank: 2, user: "CloseKing", score: 95, badge: "🥈" },
                { rank: 3, user: "DealMaster", score: 94, badge: "🥉" },
              ].map((entry) => (
                <div
                  key={entry.rank}
                  className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#18181b] p-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{entry.badge}</span>
                    <div>
                      <p className="font-medium text-zinc-200">{entry.user}</p>
                      <p className="text-xs text-zinc-500">Rank #{entry.rank}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-emerald-400">{entry.score}/100</p>
                    <button className="text-xs text-zinc-500 hover:text-emerald-400 transition-colors">
                      Watch Recording →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
