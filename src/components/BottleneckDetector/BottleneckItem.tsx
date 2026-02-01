import { Car, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getTypeIcon, getSeverityConfig } from "./utils";
import { BottleneckItemProps } from "./types";

export const BottleneckItem = ({ bottleneck, index }: BottleneckItemProps) => {
  const Icon = getTypeIcon(bottleneck.type);
  const config = getSeverityConfig(bottleneck.severity);

  return (
    <div
      className={`p-3 rounded-lg border ${config.bg} ${config.border} slide-in`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-md bg-card ${config.icon}`}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground leading-tight">
              {bottleneck.location}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {bottleneck.type.replace("_", " ")}
            </p>
          </div>
        </div>
        <Badge className={`${config.badge} text-xs uppercase`}>
          {bottleneck.severity}
        </Badge>
      </div>

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Car className="w-3 h-3" />
          <span>
            {bottleneck.affectedVehicles.toLocaleString()} vehicles
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span className="text-status-critical font-medium">
            +{bottleneck.dwellTimeIncrease}% dwell
          </span>
        </div>
      </div>
    </div>
  );
};
