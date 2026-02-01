import { School } from "lucide-react";

export const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <div className="w-12 h-12 rounded-full bg-status-optimal/10 flex items-center justify-center mb-3">
        <School className="w-6 h-6 text-status-optimal" />
      </div>
      <p className="text-sm font-medium text-foreground">
        All School Zones Clear
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        No congestion detected
      </p>
    </div>
  );
};
