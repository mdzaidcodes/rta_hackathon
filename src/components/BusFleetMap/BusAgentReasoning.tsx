import { Brain, Bus, AlertTriangle, CheckCircle, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SchoolBusData } from "./BusDeploymentStats";

export interface AgentThought {
  id: string;
  type: 'analysis' | 'decision' | 'action' | 'alert';
  message: string;
  timestamp: string;
  schoolId?: string;
}

interface BusAgentReasoningProps {
  thoughts: AgentThought[];
  schools: SchoolBusData[];
  isProcessing: boolean;
  communityName?: string;
}

export const BusAgentReasoning = ({ 
  thoughts, 
  schools,
  isProcessing,
  communityName 
}: BusAgentReasoningProps) => {
  const getThoughtIcon = (type: AgentThought['type']) => {
    switch (type) {
      case 'analysis': return <Brain className="w-3 h-3 text-blue-400" />;
      case 'decision': return <CheckCircle className="w-3 h-3 text-green-400" />;
      case 'action': return <ArrowRight className="w-3 h-3 text-primary" />;
      case 'alert': return <AlertTriangle className="w-3 h-3 text-yellow-400" />;
    }
  };

  const getThoughtBg = (type: AgentThought['type']) => {
    switch (type) {
      case 'analysis': return 'bg-blue-500/10 border-blue-500/30';
      case 'decision': return 'bg-green-500/10 border-green-500/30';
      case 'action': return 'bg-primary/10 border-primary/30';
      case 'alert': return 'bg-yellow-500/10 border-yellow-500/30';
    }
  };

  // Calculate current demand insights
  const activeSchools = schools.filter(s => s.status === 'active');
  const highDemandSchools = schools.filter(s => s.students > 2000 && s.status === 'active');
  const underservedSchools = schools.filter(s => s.busesDeployed < s.busesRequired && s.status === 'active');

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              <span>Agent Reasoning</span>
            </div>
            {isProcessing && (
              <Badge className="bg-primary/20 text-primary border-primary/50 text-xs animate-pulse">
                Thinking...
              </Badge>
            )}
          </div>
          {communityName && (
            <span className="text-xs text-muted-foreground font-normal">Analyzing {communityName}</span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Analysis Summary */}
        <div className="p-3 rounded-lg bg-secondary/30 border border-border">
          <div className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
            <Brain className="w-3 h-3 text-primary" />
            Current Analysis
          </div>
          <div className="space-y-1 text-[10px] text-muted-foreground">
            <p>• {activeSchools.length} schools currently active</p>
            {highDemandSchools.length > 0 && (
              <p className="text-yellow-400">• {highDemandSchools.length} high-demand school(s) detected</p>
            )}
            {underservedSchools.length > 0 && (
              <p className="text-red-400">• {underservedSchools.length} school(s) need more buses</p>
            )}
            {underservedSchools.length === 0 && activeSchools.length > 0 && (
              <p className="text-green-400">• All active schools adequately served</p>
            )}
          </div>
        </div>

        {/* Agent Thoughts Stream */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-muted-foreground">Decision Log</div>
          <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
            {thoughts.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground text-xs">
                Start simulation to see agent reasoning...
              </div>
            ) : (
              thoughts.map((thought) => (
                <div 
                  key={thought.id} 
                  className={`p-2 rounded-lg border ${getThoughtBg(thought.type)}`}
                >
                  <div className="flex items-start gap-2">
                    {getThoughtIcon(thought.type)}
                    <div className="flex-1">
                      <p className="text-[11px] text-foreground leading-tight">{thought.message}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[9px] text-muted-foreground flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" />
                          {thought.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Suggested */}
        {underservedSchools.length > 0 && (
          <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
            <div className="flex items-center gap-2 text-xs text-yellow-400 font-medium mb-1">
              <AlertTriangle className="w-3 h-3" />
              Suggested Actions
            </div>
            <div className="space-y-1">
              {underservedSchools.slice(0, 2).map(school => (
                <div key={school.id} className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Bus className="w-3 h-3" />
                  Deploy {school.busesRequired - school.busesDeployed} more bus(es) to {school.name}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
