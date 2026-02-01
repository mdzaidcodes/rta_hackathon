import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BottleneckDetectorProps } from "./types";
import { EmptyState } from "./EmptyState";
import { BottleneckItem } from "./BottleneckItem";

export const BottleneckDetector = ({ bottlenecks }: BottleneckDetectorProps) => {
  return (
    <Card className="h-full border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-status-warning" />
            Bottleneck Detector
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {bottlenecks.length} Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {bottlenecks.length === 0 ? (
          <EmptyState />
        ) : (
          bottlenecks.map((bottleneck, index) => (
            <BottleneckItem key={bottleneck.id} bottleneck={bottleneck} index={index} />
          ))
        )}
      </CardContent>
    </Card>
  );
};
