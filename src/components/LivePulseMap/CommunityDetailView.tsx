import { School, ZoomIn, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CommunityData } from "@/data/mockData";
import { SchoolData } from "./types";
import { getCongestionColor, getCongestionBg } from "./utils";

interface CommunityDetailViewProps {
  communityData: CommunityData;
  schools: SchoolData[];
  onBack: () => void;
}

export const CommunityDetailView = ({ communityData, schools, onBack }: CommunityDetailViewProps) => {
  const navigate = useNavigate();

  const handleSchoolClick = (schoolName: string) => {
    navigate(`/dashboard?school=${encodeURIComponent(schoolName)}`);
  };

  return (
    <div className="relative w-full h-full min-h-[400px] bg-gradient-to-br from-secondary/30 to-muted/30 rounded-xl border border-border overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-detail" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-detail)" />
        </svg>
      </div>

      {/* Animated traffic lines - Red (congested) and Blue (flowing) */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {/* Main roads */}
        <path d="M 10 50 Q 30 45 50 50 T 90 50" fill="none" stroke="hsl(var(--border))" strokeWidth="2" opacity="0.3" />
        <path d="M 50 10 Q 55 30 50 50 T 50 90" fill="none" stroke="hsl(var(--border))" strokeWidth="2" opacity="0.3" />
        
        {/* Static RED congested flow lines - slow animation */}
        <path d="M 10 50 Q 30 45 50 50 T 90 50" fill="none" stroke="hsl(var(--status-critical))" strokeWidth="1.5" strokeDasharray="4 6" className="animate-flow-red-slow" opacity="0.6" />
        
        {/* Static BLUE flowing traffic lines - fast animation */}
        <path d="M 50 10 Q 55 30 50 50 T 50 90" fill="none" stroke="hsl(var(--rta-blue))" strokeWidth="1.5" strokeDasharray="4 6" className="animate-flow-blue-fast" opacity="0.6" />
        
        {/* Secondary roads */}
        <path d="M 20 30 L 80 70" fill="none" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.2" />
        <path d="M 80 30 L 20 70" fill="none" stroke="hsl(var(--border))" strokeWidth="1" opacity="0.2" />
        
        {/* Red swiggly congestion line - slow animation */}
        <path d="M 15 35 Q 25 30 35 35 T 55 35 T 75 35 T 85 35" fill="none" stroke="hsl(var(--status-critical))" strokeWidth="1" className="animate-flow-red-slow" opacity="0.5" />
        
        {/* Blue smooth flow line - fast animation */}
        <path d="M 15 65 Q 25 70 35 65 T 55 65 T 75 65 T 85 65" fill="none" stroke="hsl(var(--rta-blue))" strokeWidth="1" className="animate-flow-blue-fast" opacity="0.5" />
      </svg>

      {/* School markers */}
      {schools.map((school) => (
        <div
          key={school.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300 hover:scale-105"
          style={{ left: `${school.coordinates.x}%`, top: `${school.coordinates.y}%` }}
          onClick={() => handleSchoolClick(school.name)}
        >
          <div className={`relative flex flex-col items-center gap-1.5 p-3 rounded-lg bg-card/95 backdrop-blur-sm border ${getCongestionBg(school.congestionIndex)} min-w-[160px] cursor-pointer hover:shadow-lg`}>
            <div className="flex items-center gap-2">
              <School className={`w-4 h-4 ${getCongestionColor(school.congestionIndex)}`} />
              <span className="text-xs font-semibold text-foreground truncate max-w-[120px]">{school.name}</span>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="text-muted-foreground">{school.students.toLocaleString()} students</span>
              <span className={`font-bold ${getCongestionColor(school.congestionIndex)}`}>CI: {school.congestionIndex}</span>
            </div>
          </div>
        </div>
      ))}

      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/95 backdrop-blur-sm border border-border hover:bg-accent transition-colors cursor-pointer z-20"
      >
        <ArrowLeft className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">Back to Overview</span>
      </button>

      {/* Community title */}
      <div className="absolute top-4 right-4 flex flex-col items-end gap-1 px-3 py-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border z-20">
        <div className="flex items-center gap-2">
          <ZoomIn className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold text-foreground">{communityData.name}</span>
        </div>
        <div className="text-[10px] text-muted-foreground">
          {communityData.students.toLocaleString()} students • {communityData.schools} schools
        </div>
        <div className={`text-xs font-semibold ${getCongestionColor(communityData.congestionIndex.average)}`}>
          Congestion Index: {communityData.congestionIndex.average}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-2 px-3 py-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border text-xs z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-0.5 bg-status-critical animate-pulse" />
            <span className="text-muted-foreground text-[10px]">Congested</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-0.5 bg-[hsl(var(--rta-blue))]" />
            <span className="text-muted-foreground text-[10px]">Flowing</span>
          </div>
        </div>
      </div>
    </div>
  );
};
