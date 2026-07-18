"use client";
import { useWebSocket } from "@/hooks/useWebSocket";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

export function AiSignalFeed() {
  const { messages, isConnected } = useWebSocket("ws://localhost:8000/ws");
  const [signals, setSignals] = useState<{ time: string, msg: string }[]>([]);

  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      setSignals((prev) => [{ time: new Date().toLocaleTimeString(), msg: lastMsg }, ...prev].slice(0, 50));
    }
  }, [messages]);

  return (
    <Card className="h-full border-indigo-500/20 shadow-indigo-500/10">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-400" />
          AI Event Signal Feed
        </CardTitle>
        <Badge variant={isConnected ? "default" : "destructive"} className={isConnected ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border-0" : ""}>
          {isConnected ? "Live" : "Offline"}
        </Badge>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] w-full rounded-md border border-border/50 p-4 bg-slate-900/50">
          {signals.length === 0 ? (
            <div className="text-center text-muted-foreground mt-10">
              No recent signals. Waiting for events...
            </div>
          ) : (
            <div className="space-y-4">
              {signals.map((signal, idx) => (
                <div key={idx} className="flex flex-col gap-1 border-b border-border/50 pb-3 last:border-0 animate-in fade-in slide-in-from-top-2">
                  <span className="text-xs text-muted-foreground">{signal.time}</span>
                  <span className="text-sm">{signal.msg}</span>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
