import { useState, useCallback, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { SchoolZoneMap } from '@/components/SchoolZoneMap';
import { CarTracker } from '@/components/CarTracker';
import { CarDetailsTable } from '@/components/CarDetailsTable';
import { SchoolZoneControls } from '@/components/SchoolZoneControls';
import { SchoolZoneMetrics } from '@/components/SchoolZoneMetrics';
import { AgentReasoningFeed } from '@/components/AgentReasoningFeed';
import {
    Car,
    createCar,
    createLane0Car,
    calculateFine,
    generateParkingDuration,
    SIMULATION_CONFIG,
} from '@/data/schoolZoneData';

// Agent log interface for reasoning feed
interface AgentLog {
    id: string;
    timestamp: Date;
    phase: 'sense' | 'reason' | 'plan' | 'act';
    message: string;
    data?: Record<string, unknown>;
}

// First person to commit a traffic violation on main road is ALWAYS Bhavya Kothari; her fine is 100 AED
const BHAVYA_PLATE = 'E67420';
const BHAVYA_FINE_AED = 100;

// Extended car with timing info
interface SimCar extends Car {
    parkScheduledExit?: number; // timestamp when car should exit
    targetSpot?: number; // which spot (0-6) the car is heading to
    stopScheduledResume?: number; // For Lane 0 cars: when to resume after illegal stop
}

const Dashboard = () => {
    const [searchParams] = useSearchParams();
    const schoolName = searchParams.get('school') || 'School';
    
    const [activeCars, setActiveCars] = useState<SimCar[]>([]);
    const [completedCars, setCompletedCars] = useState<Car[]>([]);
    const [isSimulating, setIsSimulating] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [systemStatus, setSystemStatus] = useState<'online' | 'processing' | 'alert'>('online');
    const [agentLogs, setAgentLogs] = useState<AgentLog[]>([]);
    const [simulationTime, setSimulationTime] = useState(0); // Simulation time in seconds

    const simulationRef = useRef<NodeJS.Timeout | null>(null);
    const animationRef = useRef<NodeJS.Timeout | null>(null);
    const simTimeRef = useRef<NodeJS.Timeout | null>(null);
    const carsSpawnedRef = useRef(0);
    const logsAddedRef = useRef<Set<string>>(new Set());
    const lastStopTimeRef = useRef<number>(0); // Track last time a car stopped in Lane 0
    const firstViolationCommittedRef = useRef<boolean>(false); // Bhavya is always first violator
    const simulationStartTimeRef = useRef<number>(0);

    // Time scale: 1 real second = 5 simulation seconds
    const TIME_SCALE = SIMULATION_CONFIG.TIME_SCALE;

    // Calculate metrics
    const totalCars = completedCars.length;
    const avgTime = completedCars.length > 0
        ? completedCars.reduce((sum, car) => sum + car.parkingDuration, 0) / completedCars.length
        : 0;
    const totalFines = completedCars.reduce((sum, car) => sum + car.fineAmount, 0);

    // Add agent log (with deduplication)
    const addLog = useCallback((phase: AgentLog['phase'], message: string, data?: Record<string, unknown>) => {
        const logKey = `${phase}-${message}`;
        if (logsAddedRef.current.has(logKey)) return;
        logsAddedRef.current.add(logKey);
        
        // Clean up old keys after a delay
        setTimeout(() => logsAddedRef.current.delete(logKey), 1000);

        const log: AgentLog = {
            id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
            phase,
            message,
            data,
        };
        setAgentLogs(prev => [...prev.slice(-20), log]);
    }, []);

    // Single animation loop that updates all cars
    const runAnimationLoop = useCallback(() => {
        if (animationRef.current) {
            clearInterval(animationRef.current);
        }

        const interval = 80; // Faster updates

        animationRef.current = setInterval(() => {
            const now = Date.now();

            setActiveCars(prev => {
                if (prev.length === 0) return prev;
                
                const completed: Car[] = [];
                const step = 6 * speed; // Faster movement

                // Track ALL occupied spots at the start of this frame
                const occupiedSpots = new Set<number>();
                prev.forEach(c => {
                    if (c.status === 'parked' || c.status === 'exiting') {
                        const spot = c.exitFromSpot ?? c.targetSpot ?? Math.floor(c.position / 20);
                        occupiedSpots.add(spot);
                    }
                    if ((c.status === 'entering' || c.status === 'parking') && c.targetSpot !== undefined) {
                        occupiedSpots.add(c.targetSpot);
                    }
                });

                // Find nearest available spot (right to left)
                const findAvailableSpot = (): number | null => {
                    for (let spot = 6; spot >= 0; spot--) {
                        if (!occupiedSpots.has(spot)) {
                            return spot;
                        }
                    }
                    return null; // No spots available
                };
                
                const updated = prev.map(car => {
                    switch (car.status) {
                        case 'entering': {
                            // Assign target spot if not already assigned
                            let targetSpot = car.targetSpot;
                            if (targetSpot === undefined) {
                                const availableSpot = findAvailableSpot();
                                if (availableSpot === null) {
                                    // No spot available, car waits at entry
                                    return car;
                                }
                                targetSpot = availableSpot;
                                // Reserve this spot immediately
                                occupiedSpots.add(targetSpot);
                                addLog('reason', `${car.plate} heading to P${targetSpot + 1}...`);
                            }
                            
                            // Drive along Lane 1 towards target spot position
                            const newPos = car.position + step;
                            
                            if (newPos >= 100) {
                                // Reached target spot position, start parking transition
                                return { ...car, targetSpot, status: 'parking' as const, position: 0 };
                            }
                            return { ...car, targetSpot, position: newPos };
                        }

                        case 'parking': {
                            // Transition down from Lane 1 to parking spot
                            const newPos = car.position + step;
                            
                            if (newPos >= 100) {
                                // Finished parking
                                const spotIndex = car.targetSpot ?? 0;
                                const spotPosition = spotIndex * 20;
                                
                                const parkingDuration = generateParkingDuration();
                                const exitTime = now + (parkingDuration / speed);
                                
                                addLog('act', `🅿️ ${car.plate} parked at P${spotIndex + 1}. Timer started.`);
                                
                                return {
                                    ...car,
                                    status: 'parked' as const,
                                    position: spotPosition,
                                    parkStartTime: new Date(),
                                    parkScheduledExit: exitTime,
                                };
                            }
                            return { ...car, position: newPos };
                        }

                        case 'parked': {
                            if (car.parkScheduledExit && now >= car.parkScheduledExit) {
                                const parkingMs = car.parkScheduledExit - (car.parkStartTime?.getTime() || now);
                                // Convert to simulation seconds (1 real second = TIME_SCALE sim seconds)
                                const parkingSeconds = Math.floor((parkingMs * speed * TIME_SCALE) / 1000);
                                const fineAmount = calculateFine(parkingSeconds, car.kidsCount);
                                const exitFromSpot = car.targetSpot ?? Math.floor(car.position / 20);
                                
                                addLog('sense', `${car.plate} leaving P${exitFromSpot + 1}. Duration: ${parkingSeconds}s`);
                                
                                addLog('act', `💰 FEE: ${car.plate} - AED ${fineAmount}`);
                                
                                return {
                                    ...car,
                                    status: 'exiting' as const,
                                    position: 0,
                                    exitFromSpot,
                                    parkEndTime: new Date(),
                                    parkingDuration: parkingSeconds,
                                    fineAmount,
                                };
                            }
                            return car;
                        }

                        case 'exiting': {
                            const newPos = car.position + step;
                            if (newPos >= 100) {
                                completed.push({
                                    ...car,
                                    status: 'completed' as const,
                                    exitTime: new Date(),
                                    position: 100,
                                });
                                return { ...car, status: 'completed' as const, position: 100 };
                            }
                            return { ...car, position: newPos };
                        }

                        // Lane 0 cars - driving on main road
                        case 'lane0_moving': {
                            const lane0Cars = prev.filter(c => c.lane === 'lane0');
                            
                            // Check for ANY stopped/queued car ahead (no distance limit - cannot overtake)
                            const stoppedCarsAhead = lane0Cars.filter(c => 
                                c.id !== car.id && 
                                c.position > car.position &&
                                (c.status === 'lane0_stopped' || c.status === 'lane0_queued')
                            );
                            
                            // Find the nearest stopped/queued car ahead
                            const nearestStoppedCar = stoppedCarsAhead.length > 0
                                ? stoppedCarsAhead.reduce((nearest, c) => 
                                    c.position < nearest.position ? c : nearest
                                )
                                : null;
                            
                            // Calculate max position we can move to (cannot pass stopped car)
                            const maxAllowedPosition = nearestStoppedCar 
                                ? nearestStoppedCar.position - 10 // Keep 10 units gap
                                : 100;
                            
                            // If we're already at or past the max allowed position, queue
                            if (nearestStoppedCar && car.position >= maxAllowedPosition - 2) {
                                // Log traffic jam building up
                                const queuedCount = lane0Cars.filter(c => 
                                    c.status === 'lane0_queued' || c.status === 'lane0_stopped'
                                ).length;
                                if (queuedCount === 1) {
                                    addLog('reason', `🚗 Traffic building up behind ${nearestStoppedCar.plate}...`);
                                }
                                return {
                                    ...car,
                                    status: 'lane0_queued' as const,
                                    position: Math.max(0, maxAllowedPosition),
                                };
                            }
                            
                            let newPos = car.position + step;
                            
                            // Clamp position so we cannot overtake stopped car
                            if (nearestStoppedCar && newPos >= maxAllowedPosition - 2) {
                                // We've caught up to the stopped car, queue behind it
                                const queuedCount = lane0Cars.filter(c => 
                                    c.status === 'lane0_queued' || c.status === 'lane0_stopped'
                                ).length;
                                if (queuedCount === 1) {
                                    addLog('reason', `🚗 Traffic building up behind ${nearestStoppedCar.plate}...`);
                                }
                                return {
                                    ...car,
                                    status: 'lane0_queued' as const,
                                    position: Math.max(0, maxAllowedPosition),
                                };
                            }
                            
                            // Check if there's no traffic jam currently happening
                            const hasTrafficJam = lane0Cars.some(c => c.isCausingTraffic);
                            
                            // Cooldown: at least 2 real seconds between stops
                            const timeSinceLastStop = now - lastStopTimeRef.current;
                            const cooldownPassed = timeSinceLastStop >= 2000; // 2 seconds real time
                            
                            // Only Bhavya can commit the FIRST violation; others only after. Bhavya's fine is always 100 AED.
                            const canStopIllegally = firstViolationCommittedRef.current || car.plate === BHAVYA_PLATE;
                            const isBhavya = car.plate === BHAVYA_PLATE;
                            if (canStopIllegally && !hasTrafficJam && cooldownPassed && newPos >= 35 && newPos < 42 && car.position < 35 && (isBhavya ? true : Math.random() < 0.4)) {
                                const resumeTime = now + (SIMULATION_CONFIG.LANE0_STOP_DURATION / speed);
                                lastStopTimeRef.current = now;
                                if (isBhavya) firstViolationCommittedRef.current = true;
                                const fine = isBhavya ? BHAVYA_FINE_AED : SIMULATION_CONFIG.ILLEGAL_STOP_FINE;
                                addLog('act', `🚨 TRAFFIC JAM: ${car.plate} stopped illegally to drop off ${car.kidsCount} kid(s)!`);
                                setSystemStatus('alert');
                                return {
                                    ...car,
                                    status: 'lane0_stopped' as const,
                                    stopScheduledResume: resumeTime,
                                    parkStartTime: new Date(),
                                    fineAmount: fine,
                                    isCausingTraffic: true,
                                };
                            }
                            
                            if (newPos >= 100) {
                                // Car exits without stopping - no fine
                                completed.push({
                                    ...car,
                                    status: 'completed' as const,
                                    exitTime: new Date(),
                                    position: 100,
                                });
                                return { ...car, status: 'completed' as const, position: 100 };
                            }
                            return { ...car, position: newPos };
                        }

                        case 'lane0_stopped': {
                            // Wait until resume time (only the car that caused it)
                            if (car.isCausingTraffic && car.stopScheduledResume && now >= car.stopScheduledResume) {
                                // Calculate how long they were stopped (in simulation seconds)
                                const stoppedMs = car.parkStartTime 
                                    ? now - car.parkStartTime.getTime() 
                                    : SIMULATION_CONFIG.LANE0_STOP_DURATION;
                                const stoppedSeconds = Math.floor((stoppedMs * speed * TIME_SCALE) / 1000);
                                
                                addLog('act', `⚠️ FINE ISSUED: ${car.plate} - AED ${car.fineAmount} for causing traffic jam (stopped ${stoppedSeconds}s)`);
                                addLog('reason', `🚗 Traffic clearing up...`);
                                setTimeout(() => setSystemStatus('processing'), 1500);
                                return {
                                    ...car,
                                    status: 'lane0_moving' as const,
                                    stopScheduledResume: undefined,
                                    isCausingTraffic: false,
                                    parkingDuration: stoppedSeconds, // Record how long they stopped
                                };
                            }
                            return car;
                        }

                        case 'lane0_queued': {
                            // Check if we can start moving again
                            const lane0Cars = prev.filter(c => c.lane === 'lane0');
                            
                            // Check for ANY car ahead (stopped, queued, or moving)
                            const allCarsAhead = lane0Cars.filter(c => 
                                c.id !== car.id && 
                                c.position > car.position
                            );
                            
                            // Find the nearest car ahead
                            const nearestAhead = allCarsAhead.length > 0 
                                ? allCarsAhead.reduce((nearest, c) => c.position < nearest.position ? c : nearest)
                                : null;
                            
                            // Can only move if:
                            // 1. No car ahead at all, OR
                            // 2. The car ahead is moving AND has moved far enough (14+ units ahead)
                            const canMove = !nearestAhead || 
                                (nearestAhead.status === 'lane0_moving' && nearestAhead.position > car.position + 14);
                            
                            if (canMove) {
                                // Start moving again
                                return {
                                    ...car,
                                    status: 'lane0_moving' as const,
                                    position: car.position + step * 0.5,
                                };
                            }
                            return car;
                        }

                        default:
                            return car;
                    }
                });

                if (completed.length > 0) {
                    setCompletedCars(prevCompleted => [...prevCompleted, ...completed]);
                }

                return updated.filter(c => c.status !== 'completed');
            });
        }, interval);
    }, [speed, addLog]);

    // Spawn a new car if there's space (Lane 1 - drop-off lane)
    const spawnCar = useCallback(() => {
        setActiveCars(prev => {
            // Count occupied and reserved spots
            const takenSpots = new Set<number>();
            
            prev.forEach(c => {
                // Parked cars occupy their spot
                if (c.status === 'parked') {
                    const spot = c.targetSpot ?? Math.floor(c.position / 20);
                    takenSpots.add(spot);
                }
                // Exiting cars still occupy until fully gone
                if (c.status === 'exiting') {
                    const spot = c.exitFromSpot ?? c.targetSpot ?? 0;
                    takenSpots.add(spot);
                }
                // Cars heading to a spot have reserved it
                if ((c.status === 'entering' || c.status === 'parking') && c.targetSpot !== undefined) {
                    takenSpots.add(c.targetSpot);
                }
            });

            // Also count entering cars without a spot yet (they will need one)
            const carsNeedingSpot = prev.filter(c => 
                c.status === 'entering' && c.targetSpot === undefined
            ).length;

            const availableSpots = 7 - takenSpots.size - carsNeedingSpot;

            if (availableSpots <= 0) {
                // No spots available - don't spawn
                return prev;
            }

            const car: SimCar = createCar();
            carsSpawnedRef.current += 1;

            addLog('sense', `🚗 Vehicle detected: ${car.plate}`, {
                plate: car.plate,
                owner: car.ownerName,
                kids: car.kidsCount,
            });

            addLog('reason', `Owner: ${car.ownerName}, ${car.kidsCount} kid(s). Tracking...`);

            return [...prev, car];
        });
    }, [addLog]);

    // Spawn a Lane 0 car (main road traffic)
    const spawnLane0Car = useCallback(() => {
        setActiveCars(prev => {
            // Find the last Lane 0 car position
            const lane0Cars = prev.filter(c => c.lane === 'lane0');
            const lastCar = lane0Cars.reduce((last, c) => 
                c.position < (last?.position ?? 100) ? c : last
            , null as SimCar | null);
            
            // Don't spawn if there's a car too close to the start
            if (lastCar && lastCar.position < 12) {
                return prev;
            }

            const car: SimCar = createLane0Car();

            return [...prev, car];
        });
    }, []);

    // Start simulation
    const handleSimulate = useCallback(() => {
        if (isSimulating) return;

        setIsSimulating(true);
        setSystemStatus('processing');
        carsSpawnedRef.current = 0;
        setSimulationTime(0);
        logsAddedRef.current.clear();
        firstViolationCommittedRef.current = false;
        simulationStartTimeRef.current = Date.now();

        addLog('plan', `🏫 School Rush Simulation Started (${TIME_SCALE}x speed)`);

        // First violator is ALWAYS Bhavya Kothari (E67420), fine 100 AED
        const bhavyaCar: SimCar = {
            id: `car-bhavya-${Date.now()}`,
            plate: BHAVYA_PLATE,
            ownerName: 'Bhavya Kothari',
            kidsCount: 1,
            entryTime: new Date(),
            parkingDuration: 0,
            status: 'lane0_moving',
            lane: 'lane0',
            position: 0,
            fineAmount: 0,
            isCausingTraffic: false,
        };

        setActiveCars([bhavyaCar]);
        addLog('sense', `🚗 ${BHAVYA_PLATE} (Bhavya Kothari) entering main road lane...`);

        // After 2s, Bhavya stops illegally on main road → she is ALWAYS the first violator, fine 100 AED
        setTimeout(() => {
            firstViolationCommittedRef.current = true;
            setActiveCars(prev => prev.map(car => {
                if (car.plate === BHAVYA_PLATE && car.status === 'lane0_moving') {
                    addLog('sense', `🚨 ILLEGAL STOP: ${BHAVYA_PLATE} (Bhavya Kothari) stopped on main road!`);
                    addLog('act', `💰 FINE ISSUED: ${BHAVYA_PLATE} (Bhavya Kothari) - ${BHAVYA_FINE_AED} AED for causing traffic`);

                    const completedCar: Car = {
                        ...car,
                        status: 'completed',
                        fineAmount: BHAVYA_FINE_AED,
                        exitTime: new Date(),
                        parkEndTime: new Date(),
                        parkingDuration: 5,
                    };
                    setCompletedCars(prevCompleted => [completedCar, ...prevCompleted]);

                    return {
                        ...car,
                        status: 'lane0_stopped' as const,
                        fineAmount: BHAVYA_FINE_AED,
                        isCausingTraffic: true,
                    };
                }
                return car;
            }));
        }, 2000 / speed);

        // Start the animation loop
        runAnimationLoop();

        // Start simulation time counter (updates every 200ms real time)
        simTimeRef.current = setInterval(() => {
            setSimulationTime(prev => prev + TIME_SCALE * speed);
        }, 1000);

        // Spawn first car immediately (after a short delay so Bhavya's car is visible first)
        setTimeout(() => spawnCar(), 500);

        // Continuously try to spawn cars at intervals
        simulationRef.current = setInterval(() => {
            spawnCar();
            // Spawn Lane 0 cars only AFTER Bhavya has committed first violation (~3.5s) so she is always first
            if (Date.now() - simulationStartTimeRef.current > 3500) {
                spawnLane0Car();
                setTimeout(() => spawnLane0Car(), 500 / speed);
            }
        }, SIMULATION_CONFIG.CAR_SPAWN_INTERVAL / speed);
    }, [isSimulating, spawnCar, spawnLane0Car, addLog, speed, runAnimationLoop, TIME_SCALE]);

    // Reset simulation
    const handleReset = useCallback(() => {
        if (simulationRef.current) {
            clearInterval(simulationRef.current);
            simulationRef.current = null;
        }
        if (animationRef.current) {
            clearInterval(animationRef.current);
            animationRef.current = null;
        }
        if (simTimeRef.current) {
            clearInterval(simTimeRef.current);
            simTimeRef.current = null;
        }

        setActiveCars([]);
        setCompletedCars([]);
        setIsSimulating(false);
        setSystemStatus('online');
        setAgentLogs([]);
        setSimulationTime(0);
        carsSpawnedRef.current = 0;
        logsAddedRef.current.clear();
        lastStopTimeRef.current = 0;
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (simulationRef.current) {
                clearInterval(simulationRef.current);
            }
            if (animationRef.current) {
                clearInterval(animationRef.current);
            }
            if (simTimeRef.current) {
                clearInterval(simTimeRef.current);
            }
        };
    }, []);

    // Update animation loop when speed changes
    useEffect(() => {
        if (isSimulating && animationRef.current) {
            runAnimationLoop();
        }
    }, [speed, isSimulating, runAnimationLoop]);

    return (
        <div className="min-h-screen bg-background">
            <Header systemStatus={systemStatus} />

            <main className="p-6 space-y-6 max-w-[1800px] mx-auto">
                {/* Simulation Control */}
                <SchoolZoneControls
                    onSimulate={handleSimulate}
                    onReset={handleReset}
                    isSimulating={isSimulating}
                    speed={speed}
                    onSpeedChange={setSpeed}
                />

                {/* Metrics Bar */}
                <SchoolZoneMetrics
                    totalCars={totalCars}
                    avgTime={avgTime}
                    activeCars={activeCars.length}
                    totalFines={totalFines}
                    simulationTime={simulationTime}
                    spotsAvailable={7 - activeCars.filter(c => 
                        c.status === 'parked' || c.status === 'parking' || 
                        (c.status === 'entering' && c.targetSpot !== undefined)
                    ).length}
                />

                {/* Main Dashboard Grid */}
                <div className="grid grid-cols-12 gap-6">
                    {/* Left Column - Car Tracker */}
                    <div className="col-span-3 h-[700px]">
                        <CarTracker activeCars={activeCars} />
                    </div>

                    {/* Center - School Zone Map + Terminal */}
                    <div className="col-span-6 space-y-4">
                        <SchoolZoneMap activeCars={activeCars} schoolName={schoolName} />

                        {/* Agent Reasoning Terminal */}
                        <div className="h-[280px]">
                            <AgentReasoningFeed
                                logs={agentLogs}
                                isProcessing={isSimulating}
                            />
                        </div>
                    </div>

                    {/* Right Column - Details Table */}
                    <div className="col-span-3 h-[700px]">
                        <CarDetailsTable completedCars={completedCars} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
