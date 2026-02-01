import { Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { InterventionSelectorProps } from "./types";
import { EmptyState } from "./EmptyState";
import { InterventionOptionCard } from "./InterventionOptionCard";
import { SelectedInterventionDetail } from "./SelectedInterventionDetail";

export const InterventionSelector = ({
  options,
  selectedId,
  onSelect,
  onExecute,
  isExecuting,
  showSelector,
}: InterventionSelectorProps) => {
  if (!showSelector) {
    return (
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            Intervention Options
          </CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState />
        </CardContent>
      </Card>
    );
  }

  const selectedOption = options.find((o) => o.id === selectedId);

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            Intervention Options
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {options.filter((o) => o.available).length} Available
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Options grid */}
        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
          {options.map((option) => (
            <InterventionOptionCard
              key={option.id}
              option={option}
              isSelected={option.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>

        {/* Selected option detail */}
        {selectedOption && (
          <SelectedInterventionDetail
            option={selectedOption}
            isExecuting={isExecuting}
            onExecute={onExecute}
          />
        )}
      </CardContent>
    </Card>
  );
};
