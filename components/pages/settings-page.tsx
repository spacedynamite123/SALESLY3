"use client"

import { Settings as SettingsIcon } from "lucide-react"

export function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <SettingsIcon className="h-8 w-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-zinc-100">Settings</h1>
          </div>
          <p className="text-zinc-400">Manage your account and preferences</p>
        </div>

        {/* Settings Content */}
        <div className="space-y-6">
          {/* Account Actions Section */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">Account Actions</h2>
            <p className="text-zinc-400 mb-6 text-sm">
              Sign out of your account. You will be redirected to the landing page.
            </p>
            <a
              href="/api/auth/logout"
              className="flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-zinc-900"
            >
              Log Out
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
