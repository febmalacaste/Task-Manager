"use client"

import type { Task } from "@/app/page"
import TaskCard from "./task-card"

interface TaskListProps {
  tasks: Task[]
  onToggleTask: (id: string) => void
  onDeleteTask: (id: string) => void
  onUpdateTask: (id: string, updates: Partial<Task>) => void
  onToggleStar: (id: string) => void
  onUpdateSubtask: (taskId: string, subtaskId: string, completed: boolean) => void
}

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onUpdateTask,
  onToggleStar,
  onUpdateSubtask,
}: TaskListProps) {
  const activeTasks = tasks.filter((t) => !t.completed)
  const completedTasks = tasks.filter((t) => t.completed)

  return (
    <div className="space-y-6">
      {activeTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3">Active Tasks</h2>
          <div className="space-y-3">
            {activeTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={() => onToggleTask(task.id)}
                onDelete={() => onDeleteTask(task.id)}
                onUpdate={(updates) => onUpdateTask(task.id, updates)}
                onToggleStar={() => onToggleStar(task.id)}
                onUpdateSubtask={(subtaskId, completed) => onUpdateSubtask(task.id, subtaskId, completed)}
              />
            ))}
          </div>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-muted-foreground mb-3">Completed</h2>
          <div className="space-y-3">
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={() => onToggleTask(task.id)}
                onDelete={() => onDeleteTask(task.id)}
                onUpdate={(updates) => onUpdateTask(task.id, updates)}
                onToggleStar={() => onToggleStar(task.id)}
                onUpdateSubtask={(subtaskId, completed) => onUpdateSubtask(task.id, subtaskId, completed)}
              />
            ))}
          </div>
        </div>
      )}

      {tasks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No tasks yet. Create one to get started! ✨</p>
        </div>
      )}
    </div>
  )
}
