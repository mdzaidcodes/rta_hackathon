import { Check, TrendingUp, DollarSign, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { InterventionOptionCardProps } from "./types";
import { iconMap } from "./utils";
import { ShieldCheck } from "lucide-react";

export const InterventionOptionCard = ({ option, isSelected, onSelect }: InterventionOptionCardProps) => {
  const Icon = iconMap[option.icon] || ShieldCheck;

  return (
    <button
      onClick={() => option.available && onSelect(option)}
      disabled={!option.available}
      className={cn(
        "w-full text-left p-3 rounded-lg border-2 transition-all",
        !option.available && "opacity-50 cursor-not-allowed",
        isSelected
          ? "border-primary bg-primary/5 shadow-md"
          : option.available
            ? "border-border hover:border-primary/50 hover:bg-muted/50"
            : "border-border bg-muted/30",
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "p-2 rounded-lg flex-shrink-0",
            isSelected
              ? "bg-primary text-primary-foreground"
              : "bg-muted",
          )}
        >
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">
              {option.title}
            </span>
            {!option.available && (
              <Badge
                variant="outline"
                className="text-[10px] text-destructive border-destructive/30"
              >
                UNAVAILABLE
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
            {option.available
              ? option.description
              : option.unavailableReason}
          </p>

          {/* Metrics row */}
          <div className="flex items-center gap-3 mt-2 text-xs">
            <div className="flex items-center gap-1 text-status-optimal">
              <TrendingUp className="w-3 h-3" />
              <span>+{option.throughputIncrease}%</span>
            </div>
            <div className="flex items-center gap-1 text-status-warning">
              <DollarSign className="w-3 h-3" />
              <span>${option.costImpact}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>{option.timeToExecute}min</span>
            </div>
            <Badge
              variant="outline"
              className={cn(
                "text-[10px] ml-auto",
                option.riskLevel === "low" &&
                  "text-status-optimal border-status-optimal/30",
                option.riskLevel === "medium" &&
                  "text-status-warning border-status-warning/30",
                option.riskLevel === "high" &&
                  "text-status-critical border-status-critical/30",
              )}
            >
              {option.riskLevel.toUpperCase()} RISK
            </Badge>
          </div>
        </div>

        {/* Selection indicator */}
        <div
          className={cn(
            "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
            isSelected
              ? "border-primary bg-primary"
              : "border-muted-foreground",
          )}
        >
          {isSelected && (
            <Check className="w-3 h-3 text-primary-foreground" />
          )}
        </div>
      </div>
    </button>
  );
};
