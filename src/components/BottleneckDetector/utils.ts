import { Bottleneck } from "@/data/mockData";
import {
  School,
  Car,
  Smartphone,
} from "lucide-react";

export const getTypeIcon = (type: Bottleneck["type"]) => {
  switch (type) {
    case "gate_congestion":
      return School;
    case "illegal_stopping":
      return Car;
    case "paid_lane_overflow":
      return Smartphone;
    case "remote_zone_full":
      return Car;
  }
};

export const getSeverityConfig = (severity: Bottleneck["severity"]) => {
  switch (severity) {
    case "high":
      return {
        bg: "bg-status-critical/10",
        border: "border-status-critical/30",
        badge: "bg-status-critical text-primary-foreground",
        icon: "text-status-critical",
      };
    case "medium":
      return {
        bg: "bg-[hsl(var(--school-zone-amber))]/10",
        border: "border-[hsl(var(--school-zone-amber))]/30",
        badge: "bg-[hsl(var(--school-zone-amber))] text-foreground",
        icon: "text-[hsl(var(--school-zone-amber))]",
      };
    case "low":
      return {
        bg: "bg-status-info/10",
        border: "border-status-info/30",
        badge: "bg-status-info text-primary-foreground",
        icon: "text-status-info",
      };
  }
};
