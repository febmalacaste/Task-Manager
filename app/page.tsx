"use client"

import { useState, useEffect } from "react"
import TaskList from "@/components/task-list"
import AddTaskForm from "@/components/add-task-form"
import Header from "@/components/header"
import TaskFilters from "@/components/task-filters"
import TaskStats from "@/components/task-stats"
import ProductivityStreak from "@/components/productivity-streak"

export interface Subtask {
  id: string
  title: string
  completed: boolean
}

export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  dueDate?: string
  category?: string
  recurring?: "none" | "daily" | "weekly"
  createdAt: string
  starred?: boolean
  subtasks?: Subtask[]
  notes?: string
  completedDate?: string
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Design new landing page",
      description: "Create mockups for the spring collection",
      completed: false,
      priority: "high",
      dueDate: "2025-10-25",
      category: "Design",
      recurring: "none",
      createdAt: new Date().toISOString(),
      starred: true,
      subtasks: [
        { id: "s1", title: "Create wireframes", completed: true },
        { id: "s2", title: "Design mockups", completed: false },
      ],
      notes: "Focus on mobile-first design",
    },
    {
      id: "2",
      title: "Review client feedback",
      completed: true,
      priority: "medium",
      category: "Work",
      recurring: "none",
      createdAt: new Date().toISOString(),
      starred: false,
      completedDate: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Update portfolio",
      description: "Add recent projects and case studies",
      completed: false,
      priority: "medium",
      dueDate: "2025-10-30",
      category: "Personal",
      recurring: "weekly",
      createdAt: new Date().toISOString(),
      starred: false,
      subtasks: [
        { id: "s3", title: "Gather project images", completed: true },
        { id: "s4", title: "Write case studies", completed: false },
        { id: "s5", title: "Update links", completed: false },
      ],
    },
  ])

  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState<string | null>(null)
  const [filterPriority, setFilterPriority] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<"dueDate" | "priority" | "created">("created")
  const [showCompleted, setShowCompleted] = useState(true)

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault()
        const input = document.querySelector('input[placeholder="Add a new task..."]') as HTMLInputElement
        input?.focus()
      }
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [])

  const addTask = (task: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      starred: false,
      subtasks: [],
    }
    setTasks([newTask, ...tasks])
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)))
  }

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              completedDate: !task.completed ? new Date().toISOString() : undefined,
            }
          : task,
      ),
    )
  }

  const toggleStar = (id: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, starred: !task.starred } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const updateSubtask = (taskId: string, subtaskId: string, completed: boolean) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks?.map((st) => (st.id === subtaskId ? { ...st, completed } : st)) || [],
            }
          : task,
      ),
    )
  }

  const filteredTasks = tasks
    .filter((task) => {
      if (!showCompleted && task.completed) return false
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
      const matchesCategory = !filterCategory || task.category === filterCategory
      const matchesPriority = !filterPriority || task.priority === filterPriority
      return matchesSearch && matchesCategory && matchesPriority
    })
    .sort((a, b) => {
      if (a.starred && !b.starred) return -1
      if (!a.starred && b.starred) return 1

      if (sortBy === "dueDate") {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
      if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

  const completedCount = filteredTasks.filter((t) => t.completed).length

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <Header completedCount={completedCount} totalCount={filteredTasks.length} />

        <ProductivityStreak tasks={tasks} />

        <div className="space-y-6">
          <AddTaskForm onAddTask={addTask} />

          <TaskFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterCategory={filterCategory}
            onCategoryChange={setFilterCategory}
            filterPriority={filterPriority}
            onPriorityChange={setFilterPriority}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showCompleted={showCompleted}
            onShowCompletedChange={setShowCompleted}
          />

          <TaskStats tasks={filteredTasks} />

          <TaskList
            tasks={filteredTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onUpdateTask={updateTask}
            onToggleStar={toggleStar}
            onUpdateSubtask={updateSubtask}
          />
        </div>
      </div>
    </main>
  )
}
