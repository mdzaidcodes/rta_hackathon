import { Clock, Users, Maximize2, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Car, formatTime, calculateAllowedTime } from '@/data/schoolZoneData';
import { useEffect, useState } from 'react';

// 1 real second = 5 simulation seconds
const TIME_SCALE = 5;

interface CarTrackerProps {
    activeCars: Car[];
}

export const CarTracker = ({ activeCars }: CarTrackerProps) => {
    const [, setTick] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);

    // Update every second to show live elapsed time
    useEffect(() => {
        const interval = setInterval(() => setTick(t => t + 1), 1000);
        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status: Car['status']) => {
        switch (status) {
            case 'entering': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
            case 'parked': return 'bg-amber-500/20 text-amber-400 border-amber-500/50';
            case 'exiting': return 'bg-green-500/20 text-green-400 border-green-500/50';
            case 'lane0_stopped': return 'bg-red-500/20 text-red-500 border-red-500/50';
            case 'lane0_queued': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
            case 'lane0_moving': return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
            default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
        }
    };

    const getStatusLabel = (status: Car['status']) => {
        switch (status) {
            case 'lane0_stopped': return 'stopped';
            case 'lane0_queued': return 'queued';
            case 'lane0_moving': return 'moving';
            default: return status;
        }
    };

    // Returns elapsed time in SIMULATION seconds (1 real second = 5 sim seconds)
    const getElapsedTime = (car: Car): number => {
        if (car.status === 'parked' && car.parkStartTime) {
            const realSeconds = (Date.now() - car.parkStartTime.getTime()) / 1000;
            return Math.floor(realSeconds * TIME_SCALE);
        }
        return car.parkingDuration;
    };

    const isOvertime = (car: Car): boolean => {
        if (car.status !== 'parked') return false;
        const elapsed = getElapsedTime(car); // Now in simulation seconds
        const allowed = calculateAllowedTime(car.kidsCount);
        return elapsed > allowed;
    };

    const renderCarCard = (car: Car) => {
        const elapsed = getElapsedTime(car);
        const overtime = isOvertime(car);

        return (
            <div
                key={car.id}
                className={`p-3 rounded-lg border transition-all ${overtime
                    ? 'bg-white border-red-500/50 animate-pulse'
                    : 'bg-white border-border'
                }`}
            >
                <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-sm font-semibold text-foreground">
                        {car.plate.charAt(0)}
                    </span>
                    <Badge variant="outline" className={getStatusColor(car.status)}>
                        {getStatusLabel(car.status)}
                    </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{car.kidsCount} kid{car.kidsCount > 1 ? 's' : ''}</span>
                    </div>
                    {car.status === 'parked' && (
                        <div className={`font-mono ${overtime ? 'text-red-400 font-bold' : ''}`}>
                            {formatTime(elapsed)}
                            {overtime && <span className="ml-1">⚠️</span>}
                        </div>
                    )}
                </div>
                {car.status === 'parked' && (
                    <div className="mt-2">
                        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-1000 ${overtime ? 'bg-red-500' : 'bg-green-500'}`}
                                style={{
                                    width: `${Math.min((elapsed / calculateAllowedTime(car.kidsCount)) * 100, 100)}%`
                                }}
                            />
                        </div>
                        <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
                            <span>0s</span>
                            <span>{calculateAllowedTime(car.kidsCount)}s allowed</span>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <>
            {/* Expanded Modal */}
            {isExpanded && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-card border border-border rounded-xl w-[90%] max-w-4xl max-h-[85vh] flex flex-col shadow-2xl">
                        <div className="flex items-center justify-between p-4 border-b border-border flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <Clock className="w-5 h-5 text-primary" />
                                <span className="text-xl font-semibold">Live Car Tracker</span>
                                <Badge variant="outline" className="ml-2">
                                    {activeCars.length} active
                                </Badge>
                            </div>
                            <button
                                onClick={() => setIsExpanded(false)}
                                className="p-2 hover:bg-secondary rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-auto p-4">
                            {activeCars.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-muted-foreground text-sm py-8">
                                    No active cars. Start simulation to track vehicles.
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {activeCars.map(car => renderCarCard(car))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Regular Card */}
            <Card className="h-full bg-card/50 backdrop-blur-sm border-border flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                    <CardTitle className="text-lg flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary" />
                            Live Car Tracker
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setIsExpanded(true)}
                                className="p-1 hover:bg-secondary rounded transition-colors"
                                title="Expand"
                            >
                                <Maximize2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                            </button>
                            <Badge variant="outline" className="text-xs">
                                {activeCars.length} active
                            </Badge>
                        </div>
                    </CardTitle>
                </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full pr-2">
                    {activeCars.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                            No active cars. Start simulation to track vehicles.
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {activeCars.map(car => renderCarCard(car))}
                        </div>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
        </>
    );
};
