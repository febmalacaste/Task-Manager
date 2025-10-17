"use client"

import type { Task } from "@/app/page"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Edit2, Check, X, Star, ChevronDown, ChevronUp } from "lucide-react"

interface TaskCardProps {
  task: Task
  onToggle: () => void
  onDelete: () => void
  onUpdate: (updates: Partial<Task>) => void
  onToggleStar: () => void
  onUpdateSubtask: (subtaskId: string, completed: boolean) => void
}

const PRIORITY_COLORS = {
  low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  high: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
}

const CATEGORY_COLORS: Record<string, string> = {
  Work: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  Personal: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  Design: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  Health: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  Shopping: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
}

const RECURRING_LABELS = {
  none: "",
  daily: "Daily",
  weekly: "Weekly",
}

export default function TaskCard({ task, onToggle, onDelete, onUpdate, onToggleStar, onUpdateSubtask }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description || "")
  const [editNotes, setEditNotes] = useState(task.notes || "")
  const [showSubtasks, setShowSubtasks] = useState(false)
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("")

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date()

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate({
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
        notes: editNotes.trim() || undefined,
      })
      setIsEditing(false)
    }
  }

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim()) {
      const newSubtask = {
        id: Date.now().toString(),
        title: newSubtaskTitle.trim(),
        completed: false,
      }
      onUpdate({
        subtasks: [...(task.subtasks || []), newSubtask],
      })
      setNewSubtaskTitle("")
    }
  }

  const subtaskProgress = task.subtasks
    ? Math.round((task.subtasks.filter((st) => st.completed).length / task.subtasks.length) * 100)
    : 0

  if (isEditing) {
    return (
      <div className="bg-card rounded-xl p-4 border border-border space-y-3">
        <Input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="bg-secondary/50 border-border rounded-lg font-semibold"
          placeholder="Task title"
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none text-sm"
          placeholder="Description (optional)"
          rows={2}
        />
        <textarea
          value={editNotes}
          onChange={(e) => setEditNotes(e.target.value)}
          className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none text-sm"
          placeholder="Notes (optional)"
          rows={2}
        />
        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setEditTitle(task.title)
              setEditDescription(task.description || "")
              setEditNotes(task.notes || "")
              setIsEditing(false)
            }}
            className="rounded-lg"
          >
            <X size={16} />
          </Button>
          <Button
            size="sm"
            onClick={handleSaveEdit}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
          >
            <Check size={16} />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`bg-card rounded-xl p-4 border border-border transition-all duration-200 ${
        task.completed ? "opacity-60" : ""
      } ${isOverdue ? "border-orange-300 dark:border-orange-700/50" : ""} ${
        task.starred ? "ring-2 ring-primary/30" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <Checkbox checked={task.completed} onChange={onToggle} className="mt-1" />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3
              className={`font-semibold text-foreground ${task.completed ? "line-through text-muted-foreground" : ""}`}
            >
              {task.title}
            </h3>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleStar}
                className={`rounded-lg ${
                  task.starred
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/10"
                }`}
              >
                <Star size={16} fill={task.starred ? "currentColor" : "none"} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg"
              >
                <Edit2 size={16} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onDelete}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>

          {task.description && <p className="text-sm text-muted-foreground mb-3">{task.description}</p>}

          {task.subtasks && task.subtasks.length > 0 && (
            <div className="mb-3 bg-secondary/30 rounded-lg p-3">
              <button
                onClick={() => setShowSubtasks(!showSubtasks)}
                className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors w-full"
              >
                {showSubtasks ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                Subtasks ({task.subtasks.filter((st) => st.completed).length}/{task.subtasks.length})
              </button>
              {showSubtasks && (
                <div className="mt-2 space-y-2">
                  {task.subtasks.map((subtask) => (
                    <div key={subtask.id} className="flex items-center gap-2">
                      <Checkbox
                        checked={subtask.completed}
                        onChange={(checked) => onUpdateSubtask(subtask.id, checked)}
                      />
                      <span
                        className={`text-sm ${
                          subtask.completed ? "line-through text-muted-foreground" : "text-foreground"
                        }`}
                      >
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {task.notes && (
            <div className="mb-3 bg-secondary/30 rounded-lg p-3 border-l-2 border-primary/50">
              <p className="text-xs font-medium text-muted-foreground mb-1">Notes</p>
              <p className="text-sm text-foreground">{task.notes}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {task.category && (
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  CATEGORY_COLORS[task.category] || "bg-secondary text-foreground"
                }`}
              >
                {task.category}
              </span>
            )}

            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${PRIORITY_COLORS[task.priority]}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>

            {task.recurring && task.recurring !== "none" && (
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-foreground">
                {RECURRING_LABELS[task.recurring]}
              </span>
            )}

            {task.dueDate && (
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  isOverdue
                    ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
