import { Car, Users, Clock, Timer, DollarSign, ParkingCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface SchoolZoneMetricsProps {
    totalCars: number;
    avgTime: number;
    activeCars: number;
    totalFines: number;
    simulationTime?: number;
    spotsAvailable?: number;
}

export const SchoolZoneMetrics = ({
    totalCars,
    avgTime,
    activeCars,
    totalFines,
    simulationTime = 0,
    spotsAvailable = 7,
}: SchoolZoneMetricsProps) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-AE', {
            style: 'currency',
            currency: 'AED',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const metrics = [
        {
            icon: Timer,
            label: 'Simulation Time',
            value: formatTime(simulationTime),
            color: 'text-blue-400',
            iconColor: 'text-blue-300',
            bgColor: 'bg-blue-500/10',
        },
        {
            icon: Car,
            label: 'Cars Processed',
            value: totalCars.toString(),
            color: 'text-blue-400',
            iconColor: 'text-blue-300',
            bgColor: 'bg-blue-500/10',
        },
        {
            icon: ParkingCircle,
            label: 'Spots Available',
            value: `${spotsAvailable}/7`,
            color: spotsAvailable > 0 ? 'text-emerald-400' : 'text-red-400',
            iconColor: spotsAvailable > 0 ? 'text-emerald-300' : 'text-red-300',
            bgColor: spotsAvailable > 0 ? 'bg-emerald-500/10' : 'bg-red-500/10',
        },
        {
            icon: Clock,
            label: 'Avg Drop-off Time',
            value: avgTime > 0 ? `${Math.round(avgTime)}s` : '--',
            color: 'text-orange-400',
            iconColor: 'text-orange-300',
            bgColor: 'bg-orange-500/10',
        },
        {
            icon: Users,
            label: 'Active in Zone',
            value: activeCars.toString(),
            color: 'text-blue-400',
            iconColor: 'text-blue-300',
            bgColor: 'bg-blue-500/10',
        },
        {
            icon: DollarSign,
            label: 'Total Fees',
            value: `Dhs ${totalFines}`,
            color: totalFines > 0 ? 'text-emerald-400' : 'text-slate-400',
            iconColor: totalFines > 0 ? 'text-emerald-300' : 'text-slate-300',
            bgColor: totalFines > 0 ? 'bg-emerald-500/10' : 'bg-slate-500/10',
        },
    ];

    return (
        <div className="grid grid-cols-6 gap-3">
            {metrics.map((metric, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-border">
                    <CardContent className="p-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-lg ${metric.bgColor} flex items-center justify-center`}>
                                <metric.icon className={`w-4 h-4 ${metric.iconColor}`} />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">{metric.label}</p>
                                <p className={`text-lg font-bold ${metric.color}`}>{metric.value}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
