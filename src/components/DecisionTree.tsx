import { useState, useEffect } from 'react';
import { 
  Eye, Brain, Lightbulb, Zap, Check, Circle, ChevronRight, 
  AlertCircle, Clock, ArrowRight
} from 'lucide-react';
import { DecisionNode, DecisionChoice } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface DecisionTreeProps {
  nodes: DecisionNode[];
  activeNodeId: string | null;
  onChoiceSelect: (nodeId: string, choiceId: string) => void;
  onProceed: (nodeId: string) => void;
  isProcessing: boolean;
}

export const DecisionTree = ({
  nodes,
  activeNodeId,
  onChoiceSelect,
  onProceed,
  isProcessing,
}: DecisionTreeProps) => {
  const getPhaseIcon = (phase: DecisionNode['phase']) => {
    switch (phase) {
      case 'sense': return Eye;
      case 'reason': return Brain;
      case 'plan': return Lightbulb;
      case 'act': return Zap;
    }
  };

  const getPhaseColor = (phase: DecisionNode['phase']) => {
    switch (phase) {
      case 'sense': return 'text-status-info bg-status-info/10 border-status-info/30';
      case 'reason': return 'text-status-warning bg-status-warning/10 border-status-warning/30';
      case 'plan': return 'text-terminal-text bg-terminal-text/10 border-terminal-text/30';
      case 'act': return 'text-rta-red bg-rta-red/10 border-rta-red/30';
    }
  };

  const getStatusIcon = (status: DecisionNode['status']) => {
    switch (status) {
      case 'completed': return <Check className="w-4 h-4 text-status-optimal" />;
      case 'active': return <Circle className="w-4 h-4 text-primary fill-primary animate-pulse" />;
      case 'pending': return <Circle className="w-4 h-4 text-muted-foreground" />;
      case 'skipped': return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <Brain className="w-4 h-4 text-primary" />
          Agent Decision Flow
          {isProcessing && (
            <Badge className="ml-auto bg-status-warning/20 text-status-warning border-status-warning/30">
              Processing
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {nodes.map((node, index) => {
          const Icon = getPhaseIcon(node.phase);
          const isActive = node.id === activeNodeId;
          const isCompleted = node.status === 'completed';
          const phaseColors = getPhaseColor(node.phase);

          return (
            <div key={node.id} className="relative">
              {/* Connector line */}
              {index > 0 && (
                <div className={cn(
                  "absolute -top-3 left-5 w-0.5 h-3",
                  isCompleted || isActive ? "bg-primary" : "bg-border"
                )} />
              )}

              <div className={cn(
                "rounded-lg border-2 transition-all duration-300",
                isActive ? `${phaseColors} shadow-md` : 
                isCompleted ? "bg-muted/50 border-status-optimal/30" : 
                "bg-card border-border opacity-60"
              )}>
                {/* Header */}
                <div className="flex items-center gap-3 p-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    isActive ? phaseColors.split(' ')[1] : "bg-muted"
                  )}>
                    <Icon className={cn(
                      "w-4 h-4",
                      isActive ? phaseColors.split(' ')[0] : "text-muted-foreground"
                    )} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground uppercase">
                        {node.phase}
                      </span>
                      <span className="text-sm text-muted-foreground">—</span>
                      <span className="text-sm text-foreground">{node.title}</span>
                    </div>
                  </div>
                  {getStatusIcon(node.status)}
                </div>

                {/* Substeps */}
                {(isActive || isCompleted) && (
                  <div className="px-3 pb-2">
                    <div className="grid grid-cols-2 gap-1.5">
                      {node.substeps.map((step) => (
                        <div 
                          key={step.id}
                          className={cn(
                            "flex items-center gap-2 text-xs px-2 py-1.5 rounded",
                            step.status === 'completed' ? "bg-status-optimal/10 text-status-optimal" :
                            step.status === 'processing' ? "bg-primary/10 text-primary" :
                            "bg-muted text-muted-foreground"
                          )}
                        >
                          {step.status === 'completed' ? (
                            <Check className="w-3 h-3" />
                          ) : step.status === 'processing' ? (
                            <div className="w-3 h-3 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                          ) : (
                            <Circle className="w-3 h-3" />
                          )}
                          <span className="truncate">{step.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Choices (only for active node) */}
                {isActive && node.choices && node.substeps.every(s => s.status === 'completed') && (
                  <div className="border-t border-border/50 p-3 space-y-2">
                    <p className="text-xs font-medium text-muted-foreground mb-2">
                      SELECT ACTION PATH:
                    </p>
                    <div className="grid gap-2">
                      {node.choices.map((choice) => (
                        <button
                          key={choice.id}
                          onClick={() => onChoiceSelect(node.id, choice.id)}
                          className={cn(
                            "flex items-start gap-3 p-2.5 rounded-lg border text-left transition-all",
                            node.selectedChoice === choice.id 
                              ? "border-primary bg-primary/5 ring-2 ring-primary/20" 
                              : "border-border hover:border-primary/50 hover:bg-muted/50"
                          )}
                        >
                          <div className={cn(
                            "w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center",
                            node.selectedChoice === choice.id 
                              ? "border-primary bg-primary" 
                              : "border-muted-foreground"
                          )}>
                            {node.selectedChoice === choice.id && (
                              <Check className="w-2.5 h-2.5 text-primary-foreground" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-foreground">
                                {choice.label}
                              </span>
                              {choice.recommended && (
                                <Badge className="bg-status-optimal/20 text-status-optimal text-[10px] px-1.5 py-0">
                                  RECOMMENDED
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {choice.description}
                            </p>
                            <div className="flex items-center gap-1 mt-1 text-xs text-primary">
                              <ArrowRight className="w-3 h-3" />
                              <span>{choice.impact}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Proceed button */}
                    {node.selectedChoice && (
                      <Button
                        onClick={() => onProceed(node.id)}
                        disabled={isProcessing}
                        className="w-full mt-3 bg-primary hover:bg-primary/90"
                        size="sm"
                      >
                        {isProcessing ? (
                          <>
                            <div className="w-4 h-4 mr-2 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            Proceed with Selection
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};
