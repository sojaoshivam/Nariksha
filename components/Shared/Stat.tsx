import { cn } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface StatProps {
  value: number | string
  label: string
  tooltip?: string
  suffix?: string
  className?: string
  valueClassName?: string
}

export function Stat({ value, label, tooltip, suffix = "", className, valueClassName }: StatProps) {
  const content = (
    <div className={cn("text-center space-y-2", className)}>
      <div className={cn("text-3xl md:text-4xl font-bold text-primary", valueClassName)}>
        {value}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  )

  if (tooltip) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent>
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return content
}
