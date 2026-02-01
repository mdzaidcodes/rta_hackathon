import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionCenterProps } from "./types";
import { EmptyState } from "./EmptyState";
import { InterventionDetails } from "./InterventionDetails";
import { ImpactAnalysis } from "./ImpactAnalysis";
import { ActionButtons } from "./ActionButtons";
import { DeploymentInfo } from "./DeploymentInfo";

export const ActionCenter = ({
  intervention,
  onExecute,
  isExecuting,
}: ActionCenterProps) => {
  if (!intervention) {
    return (
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Action Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card overflow-hidden">
      <CardHeader className="pb-3 bg-gradient-to-r from-[hsl(var(--school-zone-amber))]/10 to-transparent">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Action Center
          </CardTitle>
          <div className="flex items-center gap-2">
            {intervention.status === "proposed" && (
              <Badge className="text-xs bg-[hsl(var(--school-zone-amber))]/20 text-[hsl(var(--school-zone-amber))] border-[hsl(var(--school-zone-amber))]/30">
                AWAITING APPROVAL
              </Badge>
            )}
            <Badge
              className={`text-xs ${
                intervention.status === "completed"
                  ? "bg-status-optimal text-primary-foreground"
                  : intervention.status === "executing"
                    ? "bg-[hsl(var(--school-zone-amber))] text-foreground"
                    : "bg-primary text-primary-foreground"
              }`}
            >
              {intervention.status.toUpperCase()}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {intervention.status === "proposed" && (
          <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-md border border-border">
            🤖 <strong>AI Recommendation:</strong> Human-in-the-loop approval required. Review intervention details and approve to execute.
          </div>
        )}
        
        <InterventionDetails intervention={intervention} />
        <ImpactAnalysis intervention={intervention} />
        
        <div className="flex gap-2">
          <ActionButtons 
            intervention={intervention} 
            isExecuting={isExecuting} 
            onExecute={onExecute} 
          />
        </div>

        <DeploymentInfo intervention={intervention} />
      </CardContent>
    </Card>
  );
};
