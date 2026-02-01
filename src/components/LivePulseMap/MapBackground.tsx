export const MapBackground = () => {
  return (
    <>
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Map details overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-20">
          {/* Neighborhood blocks */}
          <rect x="5%" y="10%" width="18%" height="15%" rx="2" fill="hsl(var(--muted))" opacity="0.3" />
          <rect x="25%" y="8%" width="15%" height="18%" rx="2" fill="hsl(var(--muted))" opacity="0.3" />
          <rect x="75%" y="12%" width="18%" height="20%" rx="2" fill="hsl(var(--muted))" opacity="0.3" />
          <rect x="8%" y="70%" width="20%" height="18%" rx="2" fill="hsl(var(--muted))" opacity="0.3" />
          <rect x="72%" y="68%" width="22%" height="22%" rx="2" fill="hsl(var(--muted))" opacity="0.3" />
          
          {/* Park/green spaces */}
          <ellipse cx="15%" cy="55%" rx="8%" ry="10%" fill="hsl(var(--status-optimal))" opacity="0.15" />
          <ellipse cx="82%" cy="45%" rx="7%" ry="8%" fill="hsl(var(--status-optimal))" opacity="0.15" />
          
          {/* Building icons */}
          <g opacity="0.4">
            {/* Downtown area buildings */}
            <rect x="45%" y="35%" width="3%" height="8%" fill="hsl(var(--muted-foreground))" opacity="0.5" />
            <rect x="49%" y="38%" width="2.5%" height="6%" fill="hsl(var(--muted-foreground))" opacity="0.5" />
            <rect x="52%" y="36%" width="3.5%" height="9%" fill="hsl(var(--muted-foreground))" opacity="0.5" />
            <rect x="56.5%" y="39%" width="2.5%" height="5%" fill="hsl(var(--muted-foreground))" opacity="0.5" />
            <rect x="60%" y="37%" width="3%" height="7%" fill="hsl(var(--muted-foreground))" opacity="0.5" />
          </g>

          {/* District labels */}
          <text x="15%" y="20%" className="fill-muted-foreground text-[10px] font-medium opacity-50">NORTH</text>
          <text x="82%" y="25%" className="fill-muted-foreground text-[10px] font-medium opacity-50">EAST</text>
          <text x="15%" y="82%" className="fill-muted-foreground text-[10px] font-medium opacity-50">SOUTH</text>
          <text x="50%" y="48%" className="fill-muted-foreground text-[12px] font-semibold opacity-60">CITY CENTER</text>

          {/* Decorative elements - transit lines */}
          <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="hsl(var(--rta-blue))" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.2" />
          <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="hsl(var(--rta-blue))" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.2" />
        </svg>
      </div>

      {/* Subtle gradient overlays for depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-primary/5 to-transparent" />
      </div>
    </>
  );
};
