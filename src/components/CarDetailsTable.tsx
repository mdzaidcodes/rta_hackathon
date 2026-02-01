import { Car, formatTime, calculateAllowedTime } from '@/data/schoolZoneData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Maximize2, X } from 'lucide-react';
import { useState } from 'react';

interface CarDetailsTableProps {
    completedCars: Car[];
}

export const CarDetailsTable = ({ completedCars }: CarDetailsTableProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    // Filter out pass-through cars (Lane 0 cars that didn't stop)
    const filteredCars = completedCars.filter(car => {
        if (car.lane === 'lane0' && car.fineAmount === 0) return false;
        return true;
    });

    const formatCurrency = (amount: number) => {
        if (amount === 0) return null;
        return new Intl.NumberFormat('en-AE', {
            style: 'currency',
            currency: 'AED',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const renderTable = () => (
        <Table>
            <TableHeader>
                <TableRow className="hover:bg-transparent border-border">
                    <TableHead className="text-[10px] text-muted-foreground font-medium px-2">Plate</TableHead>
                    <TableHead className="text-[10px] text-muted-foreground font-medium px-2">Owner</TableHead>
                    <TableHead className="text-[10px] text-muted-foreground font-medium text-center px-1">Kids</TableHead>
                    <TableHead className="text-[10px] text-muted-foreground font-medium text-center px-2">Type</TableHead>
                    <TableHead className="text-[10px] text-muted-foreground font-medium text-right px-2">Time</TableHead>
                    <TableHead className="text-[10px] text-muted-foreground font-medium text-right px-2">Fee/Fine</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {filteredCars.map((car) => {
                    const isTrafficFine = car.lane === 'lane0' && car.fineAmount > 10;
                    const isDropOff = car.lane !== 'lane0';
                    const displayAmount = isTrafficFine ? car.fineAmount : (isDropOff ? 10 : 0);

                    return (
                        <TableRow
                            key={car.id}
                            className={`border-border ${isTrafficFine ? 'bg-red-500/5' : ''}`}
                        >
                            <TableCell className="font-mono text-[11px] font-medium px-2 py-2">
                                {car.plate}
                            </TableCell>
                            <TableCell className="text-[11px] text-muted-foreground px-2 py-2 truncate max-w-[100px]">
                                {car.ownerName}
                            </TableCell>
                            <TableCell className="text-center px-1 py-2">
                                <Badge variant="outline" className="text-[10px] px-1 py-0">
                                    {car.kidsCount}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-center px-2 py-2">
                                {isTrafficFine ? (
                                    <Badge className="bg-red-500/20 text-red-400 border-red-500/50 text-[9px] px-1.5 py-0">
                                        Fine
                                    </Badge>
                                ) : isDropOff ? (
                                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50 text-[9px] px-1.5 py-0">
                                        Drop
                                    </Badge>
                                ) : (
                                    <Badge variant="outline" className="text-[9px] px-1.5 py-0">
                                        Pass
                                    </Badge>
                                )}
                            </TableCell>
                            <TableCell className="text-right font-mono text-[11px] px-2 py-2">
                                {formatTime(car.parkingDuration)}
                            </TableCell>
                            <TableCell className="text-right px-2 py-2">
                                {displayAmount > 0 ? (
                                    <Badge className={`text-[10px] px-1.5 py-0 ${isTrafficFine 
                                        ? "bg-red-500/20 text-red-400 border-red-500/50 hover:bg-red-500/30"
                                        : "bg-green-500/20 text-green-400 border-green-500/50 hover:bg-green-500/30"
                                    }`}>
                                        {displayAmount}
                                    </Badge>
                                ) : (
                                    <span className="text-muted-foreground text-[10px]">--</span>
                                )}
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );

    return (
        <>
            {/* Expanded Modal */}
            {isExpanded && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="bg-card border border-border rounded-xl w-[90%] max-w-5xl max-h-[85vh] flex flex-col shadow-2xl">
                        <div className="flex items-center justify-between p-4 border-b border-border flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <FileText className="w-5 h-5 text-primary" />
                                <span className="text-xl font-semibold">Vehicle Details Log</span>
                                <Badge variant="outline" className="ml-2">
                                    {filteredCars.length} completed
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
                            {filteredCars.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-muted-foreground text-sm py-8">
                                    No completed vehicles yet. Start simulation to see data.
                                </div>
                            ) : (
                                renderTable()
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
                            <FileText className="w-4 h-4 text-primary" />
                            Vehicle Details Log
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
                                {filteredCars.length} completed
                            </Badge>
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden">
                    <ScrollArea className="h-full">
                        {filteredCars.length === 0 ? (
                            <div className="h-full flex items-center justify-center text-muted-foreground text-sm py-8">
                                No completed vehicles yet. Start simulation to see data.
                            </div>
                        ) : (
                            renderTable()
                        )}
                    </ScrollArea>
                </CardContent>
            </Card>
        </>
    );
};
