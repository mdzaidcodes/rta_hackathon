import { MapPin } from "lucide-react";

export const MapTitle = () => {
  return (
    <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-card/95 backdrop-blur-sm border border-border">
      <MapPin className="w-3.5 h-3.5 text-primary" />
      <span className="text-xs font-medium text-foreground">Dubai School Zones • Drag to reposition</span>
    </div>
  );
};
