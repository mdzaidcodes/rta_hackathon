import { Zap, RefreshCw, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SimulationControlProps } from "./types";
import { FleetToggle } from "./FleetToggle";

export const SimulationControl = ({
  onSimulate,
  onReset,
  isSimulating,
  hasActiveSimulation,
  fleetAvailable,
  onToggleFleet,
}: SimulationControlProps) => {
  return (
    <Card className="border-2 border-dashed border-[hsl(var(--school-zone-amber))]/40 bg-gradient-to-r from-[hsl(var(--school-zone-amber))]/5 via-transparent to-primary/5">
      <CardContent className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[hsl(var(--school-zone-amber))]/10">
              <BarChart3 className="w-5 h-5 text-[hsl(var(--school-zone-amber))]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Simulation Control
              </h3>
              <p className="text-xs text-muted-foreground">
                Trigger peak drop-off hour (7:30 AM) to test AI response system
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Officer availability toggle */}
            {/* <FleetToggle fleetAvailable={fleetAvailable} onToggle={onToggleFleet} /> */}

            <Button
              variant="outline"
              size="sm"
              onClick={onReset}
              className="border-border text-muted-foreground hover:text-foreground"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset
            </Button>

            <Button
              size="sm"
              onClick={onSimulate}
              disabled={isSimulating}
              className="bg-[hsl(var(--school-zone-orange))] hover:bg-[hsl(var(--school-zone-orange))]/90 text-primary-foreground shadow-lg shadow-[hsl(var(--school-zone-orange))]/20"
            >
              {isSimulating ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Simulate Peak Hour
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
