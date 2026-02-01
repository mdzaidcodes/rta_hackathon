import { ShieldCheck } from "lucide-react";

export const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
        <ShieldCheck className="w-5 h-5 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium text-foreground">
        Awaiting Analysis
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        Complete REASON phase to see intervention options
      </p>
    </div>
  );
};
