import { Zone } from "@/data/mockData";

export const getStatusGlow = (status: Zone["status"]) => {
  switch (status) {
    case "optimal":
      return "shadow-glow-green";
    case "warning":
      return "shadow-[0_0_12px_rgba(251,191,36,0.4)]";
    case "critical":
      return "shadow-glow-red";
  }
};

export const getCongestionColor = (index: number) => {
  if (index >= 15) return "text-status-critical";
  if (index >= 10) return "text-[hsl(var(--school-zone-amber))]";
  return "text-status-optimal";
};

export const getCongestionBg = (index: number) => {
  if (index >= 15) return "bg-status-critical/10 border-status-critical/30";
  if (index >= 10) return "bg-[hsl(var(--school-zone-amber))]/10 border-[hsl(var(--school-zone-amber))]/30";
  return "bg-status-optimal/10 border-status-optimal/30";
};
