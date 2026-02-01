import { Car, Clock, TrendingUp, ShieldCheck, Brain } from "lucide-react";

interface MetricsBarProps {
  totalPassengers: number; // Actually cars per hour
  avgDwellTime: number;
  flowEfficiency: number; // Actually paid lane usage %
  activeBuses: number; // Actually enforcement actions
  aiLearningActive?: boolean; // AI system learning status
}

export const MetricsBar = ({
  totalPassengers,
  avgDwellTime,
  flowEfficiency,
  activeBuses,
  aiLearningActive = false,
}: MetricsBarProps) => {
  const metrics = [
    {
      icon: Car,
      label: "Cars Processed",
      value: Math.round(totalPassengers / 60),
      unit: "c/hr",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: Clock,
      label: "Avg Drop Time",
      value: avgDwellTime,
      unit: "sec",
      color:
        avgDwellTime < 40
          ? "text-status-optimal"
          : avgDwellTime < 55
            ? "text-[hsl(var(--school-zone-amber))]"
            : "text-status-critical",
      bg:
        avgDwellTime < 40
          ? "bg-status-optimal/10"
          : avgDwellTime < 55
            ? "bg-[hsl(var(--school-zone-amber))]/10"
            : "bg-status-critical/10",
    },
    {
      icon: TrendingUp,
      label: "Paid Lane Usage",
      value: flowEfficiency,
      unit: "%",
      color:
        flowEfficiency < 70
          ? "text-status-optimal"
          : flowEfficiency < 85
            ? "text-[hsl(var(--school-zone-amber))]"
            : "text-status-critical",
      bg:
        flowEfficiency < 70
          ? "bg-status-optimal/10"
          : flowEfficiency < 85
            ? "bg-[hsl(var(--school-zone-amber))]/10"
            : "bg-status-critical/10",
    },
    {
      icon: ShieldCheck,
      label: "Enforcement",
      value: activeBuses,
      unit: "active",
      color:
        activeBuses > 0
          ? "text-[hsl(var(--status-enforcement))]"
          : "text-muted-foreground",
      bg:
        activeBuses > 0
          ? "bg-[hsl(var(--status-enforcement))]/10"
          : "bg-muted/10",
    },
    {
      icon: Brain,
      label: "AI Learning",
      value: aiLearningActive ? "ON" : "OFF",
      unit: "",
      color: aiLearningActive ? "text-status-info" : "text-muted-foreground",
      bg: aiLearningActive ? "bg-status-info/10" : "bg-muted/10",
    },
  ];

  return (
    <div className="grid grid-cols-5 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border"
        >
          <div className={`p-2 rounded-md ${metric.bg}`}>
            <metric.icon className={`w-4 h-4 ${metric.color}`} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className="text-lg font-semibold text-foreground">
              {metric.value}
              {metric.unit && (
                <span className="text-xs font-normal text-muted-foreground ml-1">
                  {metric.unit}
                </span>
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
