import { AlertTriangle, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SelectedInterventionDetailProps } from "./types";

export const SelectedInterventionDetail = ({ option, isExecuting, onExecute }: SelectedInterventionDetailProps) => {
  return (
    <div className="border-t border-border pt-3 mt-3">
      <p className="text-xs font-medium text-muted-foreground mb-2">
        REQUIREMENTS:
      </p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {option.requirements.map((req, i) => (
          <Badge key={i} variant="secondary" className="text-xs">
            {req}
          </Badge>
        ))}
      </div>

      {/* Trade-off summary */}
      <div className="p-3 rounded-lg bg-gradient-to-r from-primary/5 to-status-warning/5 border border-dashed border-primary/30">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-status-warning" />
          <span className="text-xs font-semibold text-foreground">
            Trade-off Analysis
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Increases throughput by{" "}
          <span className="text-status-optimal font-medium">
            +{option.throughputIncrease}%
          </span>{" "}
          but increases operational cost by{" "}
          <span className="text-status-warning font-medium">
            ${option.costImpact}
          </span>
          . Execution time:{" "}
          <span className="text-foreground font-medium">
            {option.timeToExecute} minutes
          </span>
          .
        </p>
      </div>

      <Button
        onClick={onExecute}
        disabled={isExecuting}
        className="w-full mt-3 bg-rta-red hover:bg-rta-red/90"
      >
        {isExecuting ? (
          <>
            <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Executing Intervention...
          </>
        ) : (
          <>
            Execute Selected Intervention
            <ChevronRight className="w-4 h-4 ml-2" />
          </>
        )}
      </Button>
    </div>
  );
};
