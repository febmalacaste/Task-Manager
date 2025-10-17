"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { X, Eye, EyeOff } from "lucide-react"

interface TaskFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  filterCategory: string | null
  onCategoryChange: (category: string | null) => void
  filterPriority: string | null
  onPriorityChange: (priority: string | null) => void
  sortBy: "dueDate" | "priority" | "created"
  onSortChange: (sort: "dueDate" | "priority" | "created") => void
  showCompleted: boolean
  onShowCompletedChange: (show: boolean) => void
}

const CATEGORIES = ["Work", "Personal", "Design", "Health", "Shopping"]
const PRIORITIES = ["low", "medium", "high"]

export default function TaskFilters({
  searchQuery,
  onSearchChange,
  filterCategory,
  onCategoryChange,
  filterPriority,
  onPriorityChange,
  sortBy,
  onSortChange,
  showCompleted,
  onShowCompletedChange,
}: TaskFiltersProps) {
  return (
    <div className="bg-card rounded-2xl p-4 border border-border space-y-4">
      {/* Search */}
      <div>
        <Input
          type="text"
          placeholder="Search tasks... (Ctrl+K)"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="bg-secondary/50 border-border rounded-lg"
        />
      </div>

      {/* Filters and Sort */}
      <div className="flex flex-wrap gap-2">
        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={filterCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(filterCategory === cat ? null : cat)}
              className="rounded-full text-xs"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Priority Filter */}
        <div className="flex gap-2 flex-wrap">
          {PRIORITIES.map((pri) => (
            <Button
              key={pri}
              variant={filterPriority === pri ? "default" : "outline"}
              size="sm"
              onClick={() => onPriorityChange(filterPriority === pri ? null : pri)}
              className="rounded-full text-xs capitalize"
            >
              {pri}
            </Button>
          ))}
        </div>
      </div>

      {/* Sort, Show Completed, and Clear Filters */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex gap-2 items-center">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as "dueDate" | "priority" | "created")}
            className="px-3 py-1.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="created">Newest First</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
          </select>

          <Button
            variant={showCompleted ? "default" : "outline"}
            size="sm"
            onClick={() => onShowCompletedChange(!showCompleted)}
            className="rounded-lg text-xs"
          >
            {showCompleted ? <Eye size={14} /> : <EyeOff size={14} />}
          </Button>
        </div>

        {(searchQuery || filterCategory || filterPriority) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onSearchChange("")
              onCategoryChange(null)
              onPriorityChange(null)
            }}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <X size={14} className="mr-1" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  )
}
