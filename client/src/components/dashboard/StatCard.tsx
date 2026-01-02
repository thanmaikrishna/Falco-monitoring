import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  className?: string;
}

export function StatCard({ label, value, icon: Icon, trend, trendUp, className }: StatCardProps) {
  return (
    <div className={cn(
      "bg-card/50 border border-border/50 p-4 rounded-sm backdrop-blur-sm relative overflow-hidden group hover:border-primary/50 transition-colors duration-300",
      className
    )}>
      {/* Decorative corner accents */}
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/20 group-hover:border-primary/60 transition-colors" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/20 group-hover:border-primary/60 transition-colors" />

      <div className="flex justify-between items-start">
        <div>
          <p className="text-muted-foreground text-xs uppercase tracking-wider font-medium mb-1 font-mono">{label}</p>
          <h3 className="text-2xl font-bold font-mono tracking-tight text-foreground">{value}</h3>
        </div>
        <div className="p-2 bg-primary/10 rounded-sm text-primary group-hover:text-primary group-hover:bg-primary/20 transition-all">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      {trend && (
        <div className="mt-3 flex items-center text-xs font-mono">
          <span className={cn(
            "mr-2 font-bold",
            trendUp ? "text-destructive" : "text-primary"
          )}>
            {trendUp ? "▲" : "▼"} {trend}
          </span>
          <span className="text-muted-foreground/50">vs last hour</span>
        </div>
      )}
    </div>
  );
}
