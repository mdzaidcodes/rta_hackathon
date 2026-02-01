import { useState, useEffect, useRef, useCallback } from "react";
import { CommunityData, DecisionNode } from "@/data/mockData";
import { SchoolData } from "../LivePulseMap/types";
import { BusRouteDetailView } from "./BusRouteDetailView";
import { BusDeploymentStats, SchoolBusData } from "./BusDeploymentStats";
import { Brain } from "lucide-react";
import { DecisionTree } from "@/components/DecisionTree";
import { AgentReasoningFeed } from "@/components/AgentReasoningFeed";
import { AgentLog } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BusCommunityDetailWrapperProps {
  communityData: CommunityData;
  schools: SchoolData[];
  onBack: () => void;
  routingDecisions?: Record<string, 'direct' | 'circular'>;
  decisionNodes?: DecisionNode[];
  activeNodeId?: string | null;
  onChoiceSelect?: (nodeId: string, choiceId: string) => void;
  onProceed?: (nodeId: string) => void;
  isProcessing?: boolean;
  showDeploymentOnly?: boolean;
  agentLogs?: AgentLog[];
  isSimulating?: boolean;
}

// Time windows
const timeWindows = ['7:30-8:00', '8:00-8:30', '8:30-9:00'];

// Generate school bus data with random drop-off counts and time windows
const generateSchoolBusData = (schools: SchoolData[]): SchoolBusData[] => {
  return schools.map((school, index) => {
    // Random drop-off count between 150-350 students
    const dropoffStudents = Math.floor(Math.random() * (350 - 150 + 1)) + 150;
    
    // Assign time window based on index
    const windowIndex = index % timeWindows.length;
    
    // Buses needed for this school (25 students per bus)
    const busesRequired = Math.ceil(dropoffStudents / 25);
    
    return {
      id: school.id,
      name: school.name,
      startTime: timeWindows[windowIndex],
      students: dropoffStudents,
      busesDeployed: 0,
      busesRequired,
      status: 'upcoming' as const,
    };
  });
};

export const BusCommunityDetailWrapper = ({ 
  communityData, 
  schools, 
  onBack,
  routingDecisions = {},
  showDeploymentOnly = false,
  decisionNodes = [],
  activeNodeId = null,
  onChoiceSelect = () => {},
  onProceed = () => {},
  isProcessing = false,
  agentLogs = [],
  isSimulating = false,
}: BusCommunityDetailWrapperProps) => {
  const [schoolBusData, setSchoolBusData] = useState<SchoolBusData[]>(() => generateSchoolBusData(schools));
  const [simulationStep, setSimulationStep] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalStudents = schoolBusData.reduce((sum, s) => sum + s.students, 0);
  const totalBusesNeeded = schoolBusData.reduce((sum, s) => sum + s.busesRequired, 0);

  const isPaused = false;

  const isWindowActive = (window: string, step: number) => {
    const simTime = 7 * 60 + step * 2;
    if (window === '7:30-8:00') return simTime >= 7 * 60 + 30 && simTime < 8 * 60;
    if (window === '8:00-8:30') return simTime >= 8 * 60 && simTime < 8 * 60 + 30;
    if (window === '8:30-9:00') return simTime >= 8 * 60 + 30 && simTime < 9 * 60;
    return false;
  };

  // Real-time deployment updates only (routes stay fixed; map buses use SVG animateMotion)
  const runDeploymentStep = useCallback((step: number) => {
    setSchoolBusData(prev =>
      prev.map(school => {
        const windowActive = isWindowActive(school.startTime, step);
        let newStatus: SchoolBusData['status'] = school.status;
        let newBusesDeployed = school.busesDeployed;

        if (windowActive) {
          newStatus = 'active';
          const progress = Math.min(1, (step % 15) / 12);
          newBusesDeployed = Math.ceil(school.busesRequired * progress);
        } else if (step > 45) {
          newStatus = 'completed';
          newBusesDeployed = school.busesRequired;
        } else {
          const windowStart = school.startTime === '7:30-8:00' ? 15 : school.startTime === '8:00-8:30' ? 30 : 45;
          if (step < windowStart) newStatus = 'upcoming';
        }

        return {
          ...school,
          status: newStatus,
          busesDeployed: Math.min(newBusesDeployed, school.busesRequired),
        };
      })
    );
  }, []);

  useEffect(() => {
    if (!isSimulating) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setSimulationStep(0);
      setSchoolBusData(generateSchoolBusData(schools));
      return;
    }
    intervalRef.current = setInterval(() => {
      setSimulationStep(prev => {
        const next = prev + 1;
        runDeploymentStep(next);
        if (next >= 60) return prev;
        return next;
      });
    }, 400);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isSimulating, schools, runDeploymentStep]);

  return (
    <div className="space-y-4">
      {/* Main Content Grid - Only show if not deployment-only mode */}
      {!showDeploymentOnly && (
        <>
          <div className="grid grid-cols-12 gap-6 items-start">
            {/* Left - Bus Deployment Stats: fixed height so row doesn't grow */}
            <div className="col-span-3 max-h-[520px] overflow-y-auto">
              <BusDeploymentStats
                schools={schoolBusData}
                totalBuses={totalBusesNeeded}
                totalStudents={totalStudents}
                communityName={communityData.name}
                routingDecisions={routingDecisions}
                isSimulating={isSimulating}
              />
            </div>

            {/* Center - Bus Route Map: fixed height */}
            <div className="col-span-6 h-[520px] flex-shrink-0">
              <BusRouteDetailView
                communityData={communityData}
                schools={schools}
                onBack={onBack}
                isSimulating={isSimulating}
                routingDecisions={routingDecisions}
              />
            </div>

            {/* Right - Agent Decision Flow: fixed height, scroll so preview doesn't grow */}
            <div className="col-span-3 max-h-[520px] overflow-y-auto">
              {decisionNodes.length > 0 ? (
                <DecisionTree
                  nodes={decisionNodes}
                  activeNodeId={activeNodeId}
                  onChoiceSelect={onChoiceSelect}
                  onProceed={onProceed}
                  isProcessing={isProcessing}
                />
              ) : (
                <Card className="border-border bg-card h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <Brain className="w-4 h-4 text-red-500" />
                      Agent Decision Flow
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 min-h-0" />
                </Card>
              )}
            </div>
          </div>

          {/* Logs at the bottom */}
          <div className="h-[280px] mt-6">
            <AgentReasoningFeed
              logs={agentLogs}
              isProcessing={isSimulating || isProcessing}
            />
          </div>
        </>
      )}

      {/* Deployment Only View */}
      {showDeploymentOnly && (
        <BusDeploymentStats
          schools={schoolBusData}
          totalBuses={totalBusesNeeded}
          totalStudents={totalStudents}
          communityName={communityData.name}
        />
      )}
    </div>
  );
};
