import { Play, RotateCcw, Gauge } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

interface SchoolZoneControlsProps {
    onSimulate: () => void;
    onReset: () => void;
    isSimulating: boolean;
    speed: number;
    onSpeedChange: (speed: number) => void;
}

export const SchoolZoneControls = ({
    onSimulate,
    onReset,
    isSimulating,
    speed,
    onSpeedChange,
}: SchoolZoneControlsProps) => {
    return (
        <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardContent className="p-4">
                <div className="flex items-center justify-between gap-6">
                    {/* Left: Title and description */}
                    <div className="flex-1">
                        <h2 className="text-lg font-semibold text-foreground">School Zone Simulation</h2>
                        <p className="text-sm text-muted-foreground">
                            Track vehicles entering and exiting the school drop-off zone
                        </p>
                    </div>

                    {/* Center: Speed control */}
                    <div className="flex items-center gap-4 px-4 border-l border-r border-border">
                        <div className="flex items-center gap-2">
                            <Gauge className="w-4 h-4 text-muted-foreground" />
                            <Label className="text-sm text-muted-foreground whitespace-nowrap">
                                Speed: {speed}x
                            </Label>
                        </div>
                        <Slider
                            value={[speed]}
                            onValueChange={([v]) => onSpeedChange(v)}
                            min={1}
                            max={4}
                            step={1}
                            className="w-24"
                        />
                    </div>

                    {/* Right: Action buttons */}
                    <div className="flex items-center gap-3">
                        <Button
                            onClick={onSimulate}
                            disabled={isSimulating}
                            className="gap-2 bg-primary hover:bg-primary/90"
                        >
                            <Play className="w-4 h-4" />
                            {isSimulating ? 'Simulating...' : 'Simulate School Rush'}
                        </Button>
                        <Button
                            onClick={onReset}
                            variant="outline"
                            className="gap-2"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Reset
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
