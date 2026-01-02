import { Shield, Box, Activity, Network, Server } from "lucide-react";

export function ClusterMap() {
  const nodes = Array.from({ length: 5 }, (_, i) => ({
    id: `node-${i + 1}`,
    status: i === 2 ? 'warning' : 'healthy',
    pods: 8 + Math.floor(Math.random() * 5)
  }));

  return (
    <div className="bg-card/50 border border-border/50 rounded-sm p-4 backdrop-blur-sm h-full flex flex-col">
       <h3 className="text-foreground font-mono text-sm uppercase mb-4 tracking-wider flex items-center gap-2">
         <Server className="w-4 h-4 text-primary" />
         Cluster Topology
       </h3>
       
       <div className="flex-1 grid grid-cols-2 lg:grid-cols-5 gap-4 content-center">
          {nodes.map(node => (
            <div 
              key={node.id}
              className={`
                aspect-square rounded-sm border p-3 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:scale-105
                ${node.status === 'warning' 
                  ? 'bg-orange-500/10 border-orange-500/50' 
                  : 'bg-primary/5 border-primary/30 hover:border-primary/80'}
              `}
            >
              {node.status === 'warning' && (
                <div className="absolute inset-0 bg-orange-500/10 animate-pulse" />
              )}
              
              <div className="flex justify-between items-start z-10">
                <Server className={`w-4 h-4 ${node.status === 'warning' ? 'text-orange-500' : 'text-primary'}`} />
                <div className={`w-2 h-2 rounded-full ${node.status === 'warning' ? 'bg-orange-500' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'}`} />
              </div>
              
              <div className="z-10 text-center">
                <div className="text-xs text-muted-foreground font-mono uppercase">Worker</div>
                <div className="text-sm font-bold font-mono text-foreground">{node.id}</div>
              </div>

              <div className="z-10 flex items-center justify-center gap-1 text-xs text-muted-foreground font-mono">
                <Box className="w-3 h-3" />
                {node.pods}
              </div>
            </div>
          ))}
       </div>
    </div>
  );
}
