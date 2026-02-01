import { TrendingUp, DollarSign, Clock } from "lucide-react";
import { Intervention } from "@/data/mockData";

interface ImpactAnalysisProps {
  intervention: Intervention;
}

export const ImpactAnalysis = ({ intervention }: ImpactAnalysisProps) => {
  return (
    <div className="p-4 rounded-lg border-2 border-dashed border-[hsl(var(--school-zone-amber))]/40 bg-[hsl(var(--school-zone-amber))]/5">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-[hsl(var(--school-zone-amber))]" />
        <span className="text-sm font-semibold text-foreground">
          Impact Analysis
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-md bg-status-optimal/10">
            <TrendingUp className="w-4 h-4 text-status-optimal" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Traffic Flow</p>
            <p className="text-sm font-semibold text-status-optimal">
              +{intervention.throughputIncrease}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="p-2 rounded-md bg-[hsl(var(--school-zone-amber))]/10">
            <DollarSign className="w-4 h-4 text-[hsl(var(--school-zone-amber))]" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Op. Cost</p>
            <p className="text-sm font-semibold text-[hsl(var(--school-zone-amber))]">
              +AED {intervention.costImpact.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">
          Execution time:{" "}
          <span className="font-medium text-foreground">
            {intervention.timeToExecute} minutes
          </span>
        </span>
      </div>
    </div>
  );
};
