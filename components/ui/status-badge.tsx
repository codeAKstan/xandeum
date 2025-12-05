import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: "online" | "offline" | "degraded"
  size?: "sm" | "md" | "lg"
}

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const sizeClasses = {
    sm: "h-1.5 w-1.5",
    md: "h-2 w-2",
    lg: "h-2.5 w-2.5",
  }

  const statusConfig = {
    online: {
      color: "bg-success",
      label: "Online",
      textColor: "text-success",
    },
    offline: {
      color: "bg-destructive",
      label: "Offline",
      textColor: "text-destructive",
    },
    degraded: {
      color: "bg-warning",
      label: "Degraded",
      textColor: "text-warning",
    },
  }

  const config = statusConfig[status]

  return (
    <div className="flex items-center gap-2">
      <span className={cn("rounded-full", sizeClasses[size], config.color, status === "online" && "animate-pulse")} />
      <span className={cn("text-sm font-medium capitalize", config.textColor)}>{config.label}</span>
    </div>
  )
}
