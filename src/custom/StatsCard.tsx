import type { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardProps {
  icon: ReactNode
  label: string
  value: string | number
  subtitle?: string
  variant?: "default" | "primary" | "accent"
}

export function StatsCard({ icon, label, value, subtitle, variant = "default" }: StatsCardProps) {
  const bgColors = {
    default: "bg-muted",
    primary: "bg-primary/10",
    accent: "bg-accent/10",
  }

  const iconColors = {
    default: "text-muted-foreground",
    primary: "text-primary",
    accent: "text-accent",
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          </div>
          <div className={`p-3 rounded-lg ${bgColors[variant]}`}>
            <div className={`w-6 h-6 ${iconColors[variant]}`}>{icon}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
