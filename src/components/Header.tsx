import { Activity, Radio, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

interface HeaderProps {
  systemStatus: "online" | "processing" | "alert";
}

export const Header = ({ systemStatus }: HeaderProps) => {
  const location = useLocation();

  const statusConfig = {
    online: {
      label: "System Online",
      className: "bg-status-optimal text-primary-foreground",
    },
    processing: {
      label: "Processing",
      className: "bg-status-warning text-foreground",
    },
    alert: {
      label: "Alert Active",
      className: "bg-status-critical text-primary-foreground status-pulse",
    },
  };

  const status = statusConfig[systemStatus];

  const navItems = [
    { path: '/', label: 'Live traffic map' },
    { path: '/dashboard', label: 'School Zone' },
    { path: '/bus-fleet', label: 'Bus Fleet' },
  ];

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-6">
        {/* RTA Logo Area */}
        <div className="flex items-center gap-3">
          <div className="h-12 w-16 flex items-center justify-center">
            <img src="/rta-logo.png" alt="RTA Logo" className="h-full w-full object-contain" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground tracking-tight">
              S.W.I.F.T
            </h1>
            <p className="text-xs text-muted-foreground">
              Smart-School-Zones with integrated Flow Technology
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1 ml-4">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${location.pathname === item.path
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-foreground">Team HAXOR</span>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
};
