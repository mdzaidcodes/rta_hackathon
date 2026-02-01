import { CheckCircle, ArrowRight, AlertTriangle, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Intervention } from "@/data/mockData";

interface ActionButtonsProps {
  intervention: Intervention;
  isExecuting: boolean;
  onExecute: () => void;
}

export const ActionButtons = ({ intervention, isExecuting, onExecute }: ActionButtonsProps) => {
  if (intervention.status === "completed") {
    return (
      <Button
        className="flex-1 bg-status-optimal hover:bg-status-optimal/90 text-primary-foreground"
        disabled
      >
        <CheckCircle className="w-4 h-4 mr-2" />
        Intervention Executed
      </Button>
    );
  }

  return (
    <div className="flex gap-2 w-full">
      <Button
        className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground group"
        onClick={onExecute}
        disabled={isExecuting || intervention.status === "executing"}
      >
        {isExecuting || intervention.status === "executing" ? (
          <>
            <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Executing...
          </>
        ) : (
          <>
            <Shield className="w-4 h-4 mr-2" />
            Approve & Execute
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </Button>
      
      {intervention.status === "proposed" && (
        <Button
          variant="outline"
          className="border-[hsl(var(--school-zone-amber))] text-[hsl(var(--school-zone-amber))] hover:bg-[hsl(var(--school-zone-amber))]/10"
          disabled={isExecuting}
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          Escalate
        </Button>
      )}
    </div>
  );
};
