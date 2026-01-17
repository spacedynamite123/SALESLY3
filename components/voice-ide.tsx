"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, MicOff, Square } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { FeedbackConsole } from "./feedback-console"
import type { SimulationState } from "./sales-trainer"

interface VoiceIDEProps {
  simulationState: SimulationState
  setSimulationState: (state: SimulationState) => void
}

export function VoiceIDE({ simulationState, setSimulationState }: VoiceIDEProps) {
  const [micEnabled, setMicEnabled] = useState(true)
  const [timer, setTimer] = useState(0)

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (simulationState === "recording") {
      interval = setInterval(() => {
        setTimer((t) => t + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [simulationState])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStartRecording = () => {
    setTimer(0)
    setSimulationState("recording")
  }

  const handleStopRecording = () => {
    setSimulationState("feedback")
  }

  const handleReset = () => {
    setTimer(0)
    setSimulationState("idle")
  }

  return (
    <div className="flex w-1/2 flex-col bg-[#09090b]">
      {/* IDE Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-3">
        <h2 className="text-sm font-medium text-zinc-400">Voice IDE</h2>
        <div className="flex items-center gap-2">
          <Switch
            id="mic-toggle"
            checked={micEnabled}
            onCheckedChange={setMicEnabled}
            className="data-[state=checked]:bg-emerald-500"
          />
          <Label htmlFor="mic-toggle" className="text-sm text-zinc-400">
            Microphone Input
          </Label>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          {simulationState === "idle" && (
            <IdleState key="idle" micEnabled={micEnabled} onStart={handleStartRecording} />
          )}
          {simulationState === "recording" && (
            <RecordingState key="recording" timer={formatTime(timer)} onStop={handleStopRecording} />
          )}
          {simulationState === "feedback" && <FeedbackConsole key="feedback" onReset={handleReset} />}
        </AnimatePresence>
      </div>
    </div>
  )
}

function IdleState({
  micEnabled,
  onStart,
}: {
  micEnabled: boolean
  onStart: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-1 flex-col items-center justify-center p-8"
    >
      <div className="mb-8 text-center">
        <h3 className="mb-2 text-xl font-semibold text-zinc-100">Start Simulation</h3>
        <p className="text-sm text-zinc-500">Click the microphone to begin your sales pitch</p>
      </div>

      {/* Microphone Button */}
      <motion.button
        onClick={onStart}
        disabled={!micEnabled}
        className="group relative mb-8"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" />
        <div className="absolute -inset-3 rounded-full border-2 border-red-500/30" />
        <div className="absolute -inset-6 rounded-full border border-red-500/20" />

        {/* Main Button */}
        <div
          className={`relative flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300 ${
            micEnabled
              ? "bg-gradient-to-br from-red-500 to-red-600 shadow-lg shadow-red-500/30"
              : "bg-zinc-700 cursor-not-allowed"
          }`}
        >
          {micEnabled ? <Mic className="h-10 w-10 text-white" /> : <MicOff className="h-10 w-10 text-zinc-400" />}
        </div>
      </motion.button>

      {/* Timer Display */}
      <div className="rounded-lg border border-zinc-800 bg-[#18181b] px-6 py-2">
        <span className="font-mono text-2xl text-zinc-400">00:00</span>
      </div>
    </motion.div>
  )
}

function RecordingState({
  timer,
  onStop,
}: {
  timer: string
  onStop: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-1 flex-col items-center justify-center p-8"
    >
      <div className="mb-8 text-center">
        <h3 className="mb-2 text-xl font-semibold text-red-400">Recording in Progress</h3>
        <p className="text-sm text-zinc-500">Respond to the prospect's objection</p>
      </div>

      {/* Waveform Visualization */}
      <div className="mb-8 flex h-24 items-center justify-center gap-1">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 rounded-full bg-gradient-to-t from-red-500 to-red-400"
            animate={{
              height: [Math.random() * 40 + 10, Math.random() * 80 + 20, Math.random() * 40 + 10],
            }}
            transition={{
              duration: 0.5,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              delay: i * 0.02,
            }}
          />
        ))}
      </div>

      {/* Timer */}
      <div className="mb-8 rounded-lg border border-red-500/30 bg-red-500/10 px-6 py-2">
        <span className="font-mono text-2xl text-red-400">{timer}</span>
      </div>

      {/* Stop Button */}
      <Button
        onClick={onStop}
        variant="outline"
        size="lg"
        className="border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500/20"
      >
        <Square className="mr-2 h-4 w-4 fill-current" />
        Stop Recording
      </Button>
    </motion.div>
  )
}
