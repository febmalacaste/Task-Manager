"use client"

import type { Task } from "@/app/page"

interface TaskStatsProps {
  tasks: Task[]
}

export default function TaskStats({ tasks }: TaskStatsProps) {
  const categories = [...new Set(tasks.map((t) => t.category).filter(Boolean))]
  const categoryStats = categories.map((cat) => ({
    category: cat,
    total: tasks.filter((t) => t.category === cat).length,
    completed: tasks.filter((t) => t.category === cat && t.completed).length,
  }))

  const priorityStats = {
    high: tasks.filter((t) => t.priority === "high").length,
    medium: tasks.filter((t) => t.priority === "medium").length,
    low: tasks.filter((t) => t.priority === "low").length,
  }

  if (tasks.length === 0) return null

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {/* Total Tasks */}
      <div className="bg-card rounded-xl p-4 border border-border text-center">
        <p className="text-2xl font-bold text-primary">{tasks.length}</p>
        <p className="text-xs text-muted-foreground mt-1">Total Tasks</p>
      </div>

      {/* Completed */}
      <div className="bg-card rounded-xl p-4 border border-border text-center">
        <p className="text-2xl font-bold text-green-600">{tasks.filter((t) => t.completed).length}</p>
        <p className="text-xs text-muted-foreground mt-1">Completed</p>
      </div>

      {/* High Priority */}
      <div className="bg-card rounded-xl p-4 border border-border text-center">
        <p className="text-2xl font-bold text-rose-600">{priorityStats.high}</p>
        <p className="text-xs text-muted-foreground mt-1">High Priority</p>
      </div>

      {/* Overdue */}
      <div className="bg-card rounded-xl p-4 border border-border text-center">
        <p className="text-2xl font-bold text-orange-600">
          {tasks.filter((t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length}
        </p>
        <p className="text-xs text-muted-foreground mt-1">Overdue</p>
      </div>
    </div>
  )
}
