"use client"

import type { Task } from "@/app/page"
import { Flame } from "lucide-react"

interface ProductivityStreakProps {
  tasks: Task[]
}

export default function ProductivityStreak({ tasks }: ProductivityStreakProps) {
  // Calculate streak based on completed tasks
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let streak = 0
  const currentDate = new Date(today)

  // Check backwards from today to find consecutive days with completed tasks
  while (true) {
    const dayStart = new Date(currentDate)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(currentDate)
    dayEnd.setHours(23, 59, 59, 999)

    const completedToday = tasks.filter((task) => {
      if (!task.completedDate) return false
      const completedDate = new Date(task.completedDate)
      return completedDate >= dayStart && completedDate <= dayEnd
    })

    if (completedToday.length > 0) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    } else {
      break
    }
  }

  const totalCompleted = tasks.filter((t) => t.completed).length
  const completionRate = tasks.length > 0 ? Math.round((totalCompleted / tasks.length) * 100) : 0

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
      {/* Streak */}
      <div className="bg-gradient-to-br from-orange-50 to-rose-50 dark:from-orange-950/20 dark:to-rose-950/20 rounded-xl p-4 border border-orange-200 dark:border-orange-800/30">
        <div className="flex items-center gap-2 mb-2">
          <Flame size={20} className="text-orange-500" />
          <p className="text-xs font-medium text-muted-foreground">Streak</p>
        </div>
        <p className="text-2xl font-bold text-orange-600">{streak}</p>
        <p className="text-xs text-muted-foreground mt-1">days</p>
      </div>

      {/* Completion Rate */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-xl p-4 border border-green-200 dark:border-green-800/30">
        <p className="text-xs font-medium text-muted-foreground mb-2">Completion</p>
        <p className="text-2xl font-bold text-green-600">{completionRate}%</p>
        <p className="text-xs text-muted-foreground mt-1">
          {totalCompleted} of {tasks.length}
        </p>
      </div>

      {/* Total Tasks */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800/30">
        <p className="text-xs font-medium text-muted-foreground mb-2">Total</p>
        <p className="text-2xl font-bold text-purple-600">{tasks.length}</p>
        <p className="text-xs text-muted-foreground mt-1">tasks</p>
      </div>
    </div>
  )
}
