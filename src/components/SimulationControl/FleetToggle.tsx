import { ShieldCheck, ToggleLeft, ToggleRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FleetToggleProps {
  fleetAvailable: boolean;
  onToggle: () => void;
}

export const FleetToggle = ({ fleetAvailable, onToggle }: FleetToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all text-sm",
        fleetAvailable
          ? "border-status-optimal/30 bg-status-optimal/10 text-status-optimal"
          : "border-status-warning/30 bg-status-warning/10 text-status-warning",
      )}
    >
      <ShieldCheck className="w-4 h-4" />
      <span className="font-medium">Officers</span>
      {fleetAvailable ? (
        <ToggleRight className="w-5 h-5" />
      ) : (
        <ToggleLeft className="w-5 h-5" />
      )}
    </button>
  );
};
