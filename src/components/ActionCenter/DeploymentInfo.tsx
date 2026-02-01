import { ShieldCheck } from "lucide-react";
import { Intervention } from "@/data/mockData";

interface DeploymentInfoProps {
  intervention: Intervention;
}

export const DeploymentInfo = ({ intervention }: DeploymentInfoProps) => {
  if (!intervention.unitsRequired) return null;

  return (
    <div className="flex items-center justify-center gap-2 py-2 rounded-md bg-muted text-xs text-muted-foreground">
      <ShieldCheck className="w-3.5 h-3.5" />
      <span>
        Deploying {intervention.unitsRequired} traffic officers from{" "}
        {intervention.targetZone}
      </span>
    </div>
  );
};
