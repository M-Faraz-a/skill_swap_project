import { Badge } from "@/components/ui/badge"
import { Star, Award } from "lucide-react"

interface ReputationBadgeProps {
  level: "Bronze" | "Silver" | "Gold" | "Platinum" | "Diamond"
  rating: number
  reviewCount: number
  size?: "sm" | "md" | "lg"
  showDetails?: boolean
}

export function ReputationBadge({
  level,
  rating,
  reviewCount,
  size = "md",
  showDetails = false,
}: ReputationBadgeProps) {
  const getBadgeColor = (level: string) => {
    switch (level) {
      case "Diamond":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Platinum":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Gold":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Silver":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-orange-100 text-orange-800 border-orange-200"
    }
  }

  const getIcon = (level: string) => {
    switch (level) {
      case "Diamond":
        return "💠"
      case "Platinum":
        return "💎"
      case "Gold":
        return "🥇"
      case "Silver":
        return "🥈"
      default:
        return "🥉"
    }
  }

  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-2",
  }

  return (
    <div className="flex items-center gap-2">
      <Badge variant="outline" className={`${getBadgeColor(level)} ${sizeClasses[size]} font-medium`}>
        <Award className={`${size === "sm" ? "h-3 w-3" : size === "lg" ? "h-5 w-5" : "h-4 w-4"} mr-1`} />
        {level}
      </Badge>

      {showDetails && (
        <div className="flex items-center gap-1">
          <div className="flex items-center">
            <Star className={`${size === "sm" ? "h-3 w-3" : "h-4 w-4"} fill-accent text-accent`} />
            <span className={`ml-1 font-medium ${size === "sm" ? "text-xs" : "text-sm"}`}>{rating}</span>
          </div>
          <span className={`text-muted-foreground ${size === "sm" ? "text-xs" : "text-sm"}`}>
            ({reviewCount} reviews)
          </span>
        </div>
      )}
    </div>
  )
}
