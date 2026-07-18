"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Server, Activity, Database, BrainCircuit, Bot, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type HealthStatus = "healthy" | "degraded" | "down";

interface NodeStatus {
  name: string;
  type: string;
  status: HealthStatus;
  metric: string;
  icon: React.ElementType;
}

export function SystemHealthWidget() {
  const [nodes, setNodes] = useState<NodeStatus[]>([
    { name: "KR Trading Node", type: "Server", status: "healthy", metric: "12ms", icon: Server },
    { name: "US Trading Node", type: "Server", status: "healthy", metric: "45ms", icon: Server },
    { name: "Apache Kafka", type: "Stream", status: "healthy", metric: "1.2k msg/s", icon: Activity },
    { name: "Redis Pub/Sub", type: "Cache", status: "healthy", metric: "Active", icon: Database },
    { name: "Quant Predictive", type: "AI Model", status: "healthy", metric: "98ms", icon: BrainCircuit },
    { name: "News LLM Engine", type: "LLM", status: "degraded", metric: "API Rate Limit", icon: Bot },
  ]);

  // 백엔드 API 폴링
  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/system/health");
        if (!response.ok) return;
        const data = await response.json();
        
        setNodes((prev) => 
          prev.map((node) => {
            const updated = data.nodes?.find((n: any) => n.name === node.name);
            if (updated) {
              return {
                ...node,
                status: updated.status,
                metric: updated.metric,
              };
            }
            return node;
          })
        );
      } catch (error) {
        console.error("Failed to fetch system health:", error);
      }
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 2000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: HealthStatus) => {
    switch (status) {
      case "healthy": return "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]";
      case "degraded": return "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]";
      case "down": return "bg-rose-500 shadow-[0_0_10px_rgba(225,29,72,0.5)]";
      default: return "bg-slate-500";
    }
  };

  const getStatusBorder = (status: HealthStatus) => {
    switch (status) {
      case "healthy": return "border-slate-800/50 hover:border-emerald-500/30";
      case "degraded": return "border-amber-500/30 hover:border-amber-500/50";
      case "down": return "border-rose-500/50 animate-pulse";
      default: return "border-slate-800/50";
    }
  };

  return (
    <Card className="border-slate-800/50 bg-gradient-to-br from-slate-900 to-slate-900/50 overflow-hidden relative group">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -z-10 group-hover:bg-indigo-500/10 transition-colors duration-500" />
      
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-indigo-400" />
            System & AI Health
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-1">Real-time infrastructure monitoring</p>
        </div>
        {/* Global Status Indicator */}
        <div className="flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          ALL SYSTEMS GO
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {nodes.map((node) => (
            <div 
              key={node.name} 
              className={cn(
                "p-3 rounded-lg border bg-slate-950/50 flex flex-col gap-2 transition-all duration-300",
                getStatusBorder(node.status)
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 text-slate-300">
                  <node.icon className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-medium truncate">{node.name}</span>
                </div>
                {/* Blinking Dot */}
                <div className={cn("w-2 h-2 rounded-full flex-shrink-0 mt-1", getStatusColor(node.status))} />
              </div>
              <div className="flex items-end justify-between mt-auto">
                <span className="text-[10px] text-slate-500">{node.type}</span>
                <span className={cn(
                  "text-xs font-semibold font-mono",
                  node.status === "healthy" ? "text-emerald-400" : 
                  node.status === "degraded" ? "text-amber-400" : "text-rose-400"
                )}>
                  {node.metric}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
