export const MapLegend = () => {
  return (
    <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 px-2.5 py-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border text-[10px]">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-status-optimal" />
          <span className="text-muted-foreground">Optimal</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[hsl(var(--school-zone-amber))]" />
          <span className="text-muted-foreground">Warning</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-status-critical" />
          <span className="text-muted-foreground">Critical</span>
        </div>
      </div>
      <div className="flex items-center gap-3 pt-1 border-t border-border/50">
        <div className="flex items-center gap-1">
          <div className="w-6 h-0.5 bg-status-critical animate-pulse" />
          <span className="text-muted-foreground">Congested</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-6 h-0.5 bg-[hsl(var(--rta-blue))]" />
          <span className="text-muted-foreground">Flowing</span>
        </div>
      </div>
    </div>
  );
};
