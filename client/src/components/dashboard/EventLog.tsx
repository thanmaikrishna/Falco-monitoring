import { MOCK_ALERTS, SEVERITY_COLORS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { AlertTriangle, Terminal, ShieldAlert, Info, ShieldCheck } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const PRIORITY_ICONS = {
  Critical: ShieldAlert,
  Error: AlertTriangle,
  Warning: AlertTriangle,
  Notice: Info,
  Info: ShieldCheck,
};

export function EventLog() {
  return (
    <div className="h-full flex flex-col bg-card/50 border border-border/50 rounded-sm backdrop-blur-sm overflow-hidden">
      <div className="p-3 border-b border-border/50 flex items-center justify-between bg-black/20">
        <h3 className="font-mono text-sm uppercase tracking-wider text-foreground flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          Live Security Feed
        </h3>
        <span className="text-[10px] font-mono text-primary animate-pulse">● LIVE</span>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="divide-y divide-border/30">
          {MOCK_ALERTS.map((alert) => {
            const Icon = PRIORITY_ICONS[alert.priority];
            return (
              <div 
                key={alert.id} 
                className="p-4 hover:bg-white/5 transition-colors group cursor-pointer border-l-2 border-l-transparent hover:border-l-primary"
              >
                <div className="flex items-start gap-3">
                  <div className={cn("mt-1 p-1 rounded-sm border", SEVERITY_COLORS[alert.priority])}>
                    <Icon className="w-3 h-3" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={cn("text-xs font-bold font-mono px-1.5 py-0.5 rounded", SEVERITY_COLORS[alert.priority])}>
                        {alert.priority.toUpperCase()}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {new Date(alert.time).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    <h4 className="text-sm font-medium text-foreground truncate font-sans mb-1">
                      {alert.rule}
                    </h4>
                    
                    <p className="text-xs text-muted-foreground font-mono break-all line-clamp-2 bg-black/30 p-2 rounded border border-border/30">
                      {alert.output}
                    </p>
                    
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {alert.tags.map(tag => (
                        <span key={tag} className="text-[10px] text-primary/70 bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20 font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
