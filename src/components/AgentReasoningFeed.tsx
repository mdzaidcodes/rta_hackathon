import { useEffect, useState } from 'react';
import { Brain, Eye, Lightbulb, Zap, Terminal } from 'lucide-react';
import { AgentLog } from '@/data/mockData';

interface AgentReasoningFeedProps {
  logs: AgentLog[];
  isProcessing: boolean;
}

export const AgentReasoningFeed = ({ logs, isProcessing }: AgentReasoningFeedProps) => {
  const [visibleLogs, setVisibleLogs] = useState<AgentLog[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (logs.length === 0) {
      setVisibleLogs([]);
      setCurrentIndex(0);
      return;
    }

    if (currentIndex < logs.length) {
      const timer = setTimeout(() => {
        setVisibleLogs(prev => [...prev, logs[currentIndex]]);
        setCurrentIndex(prev => prev + 1);
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [logs, currentIndex]);

  const getPhaseIcon = (phase: AgentLog['phase']) => {
    switch (phase) {
      case 'sense': return Eye;
      case 'reason': return Brain;
      case 'plan': return Lightbulb;
      case 'act': return Zap;
    }
  };

  const getPhaseColor = (phase: AgentLog['phase']) => {
    switch (phase) {
      case 'sense': return 'text-status-info';
      case 'reason': return 'text-status-warning';
      case 'plan': return 'text-terminal-text';
      case 'act': return 'text-status-critical';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="terminal-window h-full flex flex-col">
      {/* Terminal header */}
      <div className="terminal-header border-b border-white/10">
        <div className="terminal-dot bg-status-critical" />
        <div className="terminal-dot bg-status-warning" />
        <div className="terminal-dot bg-status-optimal" />
        <div className="flex items-center gap-2 ml-3">
          <Terminal className="w-3.5 h-3.5 text-terminal-text" />
          <span className="text-xs text-terminal-text/80 font-mono">agent_reasoning.log</span>
        </div>
        {isProcessing && (
          <span className="ml-auto text-xs text-terminal-text/60 font-mono animate-pulse">
            Processing...
          </span>
        )}
      </div>

      {/* Terminal body */}
      <div className="terminal-body flex-1 overflow-auto">
        {visibleLogs.length === 0 && !isProcessing ? (
          <div className="text-terminal-dim">
            <p>$ urban_flow_agent --status</p>
            <p className="text-terminal-text mt-1">Agent Status: IDLE</p>
            <p className="text-terminal-dim mt-2">Awaiting simulation trigger...</p>
            <span className="terminal-cursor">▋</span>
          </div>
        ) : (
          <div className="space-y-2">
            {visibleLogs.map((log, index) => {
              const Icon = getPhaseIcon(log.phase);
              const color = getPhaseColor(log.phase);

              return (
                <div 
                  key={log.id} 
                  className="fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-terminal-dim text-xs whitespace-nowrap">
                      [{formatTime(log.timestamp)}]
                    </span>
                    <Icon className={`w-3.5 h-3.5 mt-0.5 ${color} flex-shrink-0`} />
                    <div className="flex-1">
                      <span className={`text-xs uppercase font-semibold ${color}`}>
                        {log.phase}:
                      </span>
                      <span className="text-terminal-text ml-2 text-sm">
                        {log.message}
                      </span>
                    </div>
                  </div>
                  
                  {log.data && (
                    <div className="ml-20 mt-1 text-xs text-terminal-dim font-mono">
                      {Object.entries(log.data).map(([key, value]) => (
                        <span key={key} className="mr-3">
                          {key}=<span className="text-status-info">{String(value)}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isProcessing && currentIndex >= logs.length && (
              <div className="text-terminal-text mt-2">
                <span className="terminal-cursor">▋</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
