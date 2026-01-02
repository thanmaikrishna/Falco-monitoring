import { StatCard } from "@/components/dashboard/StatCard";
import { AlertChart } from "@/components/dashboard/AlertChart";
import { EventLog } from "@/components/dashboard/EventLog";
import { ClusterMap } from "@/components/dashboard/ClusterMap";
import { MOCK_STATS } from "@/lib/mock-data";
import { AlertCircle, Shield, Server, Activity, Search, Bell, Box } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 overflow-hidden flex flex-col">
      {/* Decorative scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 scanlines opacity-50" />
      
      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-border/40 bg-background/80 backdrop-blur-md flex items-center px-6 sticky top-0 z-40">
        <div className="flex items-center gap-3 w-64">
          <div className="w-8 h-8 bg-primary/20 rounded flex items-center justify-center text-primary border border-primary/50">
            <Shield className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold tracking-widest uppercase font-mono">
            Falco<span className="text-primary">Sec</span>
          </h1>
        </div>
        
        <div className="flex-1 flex items-center gap-4 px-4">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search logs, rules, pods..." 
              className="bg-secondary/50 border-border/50 pl-9 font-mono text-sm focus-visible:ring-primary/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono animate-pulse">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            LIVE THREATS
          </div>
          
          <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
          
          <div className="w-8 h-8 rounded bg-primary/20 border border-primary/30 flex items-center justify-center font-mono font-bold text-primary text-xs">
            OP
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-16 lg:w-64 border-r border-border/40 bg-background/50 backdrop-blur flex flex-col py-6 hidden md:flex">
          <nav className="space-y-2 px-3">
            {[
              { icon: Activity, label: "Overview", active: true },
              { icon: AlertCircle, label: "Events", active: false },
              { icon: Server, label: "Infrastructure", active: false },
              { icon: Shield, label: "Policies", active: false },
            ].map((item) => (
              <button
                key={item.label}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group
                  ${item.active 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
                `}
              >
                <item.icon className={`w-5 h-5 ${item.active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`} />
                <span className="font-mono text-sm uppercase tracking-wide hidden lg:block">{item.label}</span>
                {item.active && <div className="ml-auto w-1 h-1 bg-primary rounded-full hidden lg:block shadow-[0_0_8px_rgba(6,182,212,0.8)]" />}
              </button>
            ))}
          </nav>
          
          <div className="mt-auto px-6 hidden lg:block">
            <div className="p-4 rounded border border-border/50 bg-secondary/30">
              <h4 className="text-xs font-mono text-muted-foreground mb-2 uppercase">System Status</h4>
              <div className="flex items-center gap-2 text-green-400 text-sm font-bold font-mono">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                OPERATIONAL
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Stat Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard 
                label="Total Events (24h)" 
                value={MOCK_STATS.totalEvents} 
                icon={Activity} 
                trend="12%" 
                trendUp={true}
              />
              <StatCard 
                label="Critical Threats" 
                value={MOCK_STATS.critical} 
                icon={AlertCircle} 
                trend="5%" 
                trendUp={true}
                className="border-destructive/30 bg-destructive/5"
              />
              <StatCard 
                label="Active Nodes" 
                value={MOCK_STATS.nodes} 
                icon={Server}
              />
              <StatCard 
                label="Monitored Pods" 
                value={MOCK_STATS.pods} 
                icon={Box} 
              />
            </div>

            {/* Main Grid: Charts & Maps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
              <div className="lg:col-span-2 h-full">
                <AlertChart />
              </div>
              <div className="lg:col-span-1 h-full">
                <ClusterMap />
              </div>
            </div>

            {/* Bottom Section: Logs */}
            <div className="grid grid-cols-1 gap-6 h-[500px]">
              <EventLog />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
