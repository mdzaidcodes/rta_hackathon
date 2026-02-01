import { Bus, Users, School } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export interface SchoolBusData {
  id: string;
  name: string;
  startTime: string;
  students: number;
  busesDeployed: number;
  busesRequired: number;
  status: 'active' | 'upcoming' | 'completed';
}

interface BusDeploymentStatsProps {
  schools: SchoolBusData[];
  currentTime?: string;
  totalBuses: number;
  totalStudents: number;
  communityName?: string;
  /** Agent routing: direct (hub→school) or circular (hub→schools→hub) per school */
  routingDecisions?: Record<string, 'direct' | 'circular'>;
  /** When true, show buses on route (direct + circular) instead of sum(busesDeployed) */
  isSimulating?: boolean;
}

export const BusDeploymentStats = ({ 
  schools, 
  totalBuses, 
  totalStudents,
  communityName,
  routingDecisions = {},
  isSimulating = false,
}: BusDeploymentStatsProps) => {
  const deployedBuses = schools.reduce((sum, s) => sum + s.busesDeployed, 0);
  const displayedBusesActive = Math.min(deployedBuses, totalBuses);
  const activeSchools = schools.filter(s => s.status === 'active');
  const activeStudents = activeSchools.reduce((sum, s) => sum + s.students, 0);

  const getStatusColor = (status: SchoolBusData['status']) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'upcoming': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'completed': return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  const getStatusLabel = (status: SchoolBusData['status']) => {
    switch (status) {
      case 'active': return 'Active';
      case 'upcoming': return 'Upcoming';
      case 'completed': return 'Done';
    }
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Bus className="w-5 h-5 text-primary" />
            <span>Bus Deployment</span>
          </div>
          {communityName && (
            <span className="text-xs text-muted-foreground font-normal">{communityName} Area</span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-1">
              <Bus className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Buses Active</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{displayedBusesActive}</div>
            <div className="text-[10px] text-muted-foreground">of {totalBuses} total</div>
          </div>
          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-muted-foreground">To Drop</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{activeStudents.toLocaleString()}</div>
            <div className="text-[10px] text-muted-foreground">of {totalStudents.toLocaleString()} total</div>
          </div>
        </div>

        {/* Fleet Utilization */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Fleet Utilization</span>
            <span className="text-foreground font-medium">{totalBuses > 0 ? Math.round((displayedBusesActive / totalBuses) * 100) : 0}%</span>
          </div>
          <Progress value={totalBuses > 0 ? (displayedBusesActive / totalBuses) * 100 : 0} className="h-2" />
        </div>

        {/* Per-School Breakdown - Sorted by student count (highest first) */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
            <School className="w-3 h-3" />
            Schools by Demand
          </div>
          <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
            {[...schools].sort((a, b) => b.students - a.students).map((school, index) => (
              <div 
                key={school.id} 
                className={`p-2 rounded-lg border ${
                  school.status === 'active' ? 'bg-green-500/5 border-green-500/30' :
                  school.status === 'upcoming' ? 'bg-yellow-500/5 border-yellow-500/30' :
                  'bg-white border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground">#{index + 1}</span>
                    <span className="text-xs font-medium text-foreground truncate max-w-[100px]">{school.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {routingDecisions[school.id] && (
                      <Badge variant="outline" className={`text-[9px] ${
                        routingDecisions[school.id] === 'direct' 
                          ? 'bg-status-optimal/20 text-status-optimal border-status-optimal/50' 
                          : 'bg-muted text-muted-foreground border-border'
                      }`}>
                        {routingDecisions[school.id] === 'direct' ? 'Direct' : 'Circular'}
                      </Badge>
                    )}
                    <Badge variant="outline" className={`text-[10px] ${getStatusColor(school.status)}`}>
                      {getStatusLabel(school.status)}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {school.students} students
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white border text-muted-foreground">
                    {school.startTime}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] mt-1">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Bus className="w-3 h-3" />
                    {school.busesDeployed}/{school.busesRequired} buses
                  </span>
                  <Progress 
                    value={(school.busesDeployed / school.busesRequired) * 100} 
                    className="h-1.5 w-20" 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
