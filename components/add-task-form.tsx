"use client"

import type React from "react"

import { useState } from "react"
import type { Task } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus } from "lucide-react"

interface AddTaskFormProps {
  onAddTask: (task: Omit<Task, "id" | "createdAt">) => void
}

const CATEGORIES = ["Work", "Personal", "Design", "Health", "Shopping"]
const PRIORITIES = ["low", "medium", "high"] as const
const RECURRING_OPTIONS = ["none", "daily", "weekly"] as const

export default function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium")
  const [category, setCategory] = useState("Personal")
  const [dueDate, setDueDate] = useState("")
  const [recurring, setRecurring] = useState<"none" | "daily" | "weekly">("none")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    onAddTask({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate || undefined,
      recurring,
      completed: false,
    })

    setTitle("")
    setDescription("")
    setPriority("medium")
    setCategory("Personal")
    setDueDate("")
    setRecurring("none")
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-sm border border-border">
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
            Task Title
          </label>
          <Input
            id="title"
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-secondary/50 border-border rounded-lg focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
            Description (optional)
          </label>
          <textarea
            id="description"
            placeholder="Add more details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            rows={2}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="priority" className="block text-sm font-medium text-foreground mb-2">
              Priority
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
              className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p} className="capitalize">
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-foreground mb-2">
              Due Date (optional)
            </label>
            <Input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-secondary/50 border-border rounded-lg focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div>
            <label htmlFor="recurring" className="block text-sm font-medium text-foreground mb-2">
              Recurring
            </label>
            <select
              id="recurring"
              value={recurring}
              onChange={(e) => setRecurring(e.target.value as "none" | "daily" | "weekly")}
              className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {RECURRING_OPTIONS.map((r) => (
                <option key={r} value={r} className="capitalize">
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold py-2 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Add Task
        </Button>
      </div>
    </form>
  )
}
