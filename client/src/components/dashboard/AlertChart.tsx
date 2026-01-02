import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { time: "10:00", events: 40, critical: 2 },
  { time: "10:15", events: 30, critical: 1 },
  { time: "10:30", events: 20, critical: 0 },
  { time: "10:45", events: 27, critical: 3 },
  { time: "11:00", events: 18, critical: 0 },
  { time: "11:15", events: 23, critical: 1 },
  { time: "11:30", events: 34, critical: 4 },
  { time: "11:45", events: 45, critical: 8 },
  { time: "12:00", events: 38, critical: 2 },
  { time: "12:15", events: 50, critical: 5 },
  { time: "12:30", events: 42, critical: 3 },
  { time: "12:45", events: 35, critical: 1 },
];

export function AlertChart() {
  return (
    <div className="h-[300px] w-full bg-card/50 border border-border/50 rounded-sm p-4 backdrop-blur-sm relative">
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
       <h3 className="text-foreground font-mono text-sm uppercase mb-4 tracking-wider flex items-center gap-2">
         <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
         Event Volume
       </h3>
       
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))', 
              borderColor: 'hsl(var(--border))',
              color: 'hsl(var(--foreground))',
              fontFamily: 'var(--font-mono)'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="events" 
            stroke="hsl(var(--primary))" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorEvents)" 
          />
          <Area 
            type="monotone" 
            dataKey="critical" 
            stroke="hsl(var(--destructive))" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorCritical)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
