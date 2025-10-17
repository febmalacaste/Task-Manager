interface HeaderProps {
  completedCount: number
  totalCount: number
}

export default function Header({ completedCount, totalCount }: HeaderProps) {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="mb-8 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2 text-balance">My Tasks</h1>
      <p className="text-muted-foreground text-lg mb-6">Stay organized and productive</p>

      <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-muted-foreground">Progress</span>
          <span className="text-sm font-semibold text-primary">
            {completedCount} of {totalCount}
          </span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}
