"use client";

import { Radar, AlertCircle, TrendingUp, TrendingDown, Crosshair, Scale } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { cn } from "@/lib/utils";

// Mock Depth Data
const DEPTH_DATA = [
  { price: 149.50, bid: 0, ask: 1200 },
  { price: 149.60, bid: 0, ask: 1500 },
  { price: 149.70, bid: 0, ask: 2100 },
  { price: 149.80, bid: 0, ask: 3500 },
  { price: 149.90, bid: 0, ask: 5800 },
  { price: 150.00, bid: 0, ask: 12500 }, // Ask Wall
  { price: 150.10, bid: 0, ask: 100 },
  { price: 150.15, bid: 0, ask: 0 }, // Midpoint
  { price: 150.20, bid: 200, ask: 0 },
  { price: 150.30, bid: 4500, ask: 0 },
  { price: 150.40, bid: 5200, ask: 0 },
  { price: 150.50, bid: 6100, ask: 0 },
  { price: 150.60, bid: 15000, ask: 0 }, // Bid Wall
  { price: 150.70, bid: 2100, ask: 0 },
  { price: 150.80, bid: 1100, ask: 0 },
];

const SPOOFING_ALERTS = [
  { id: 1, time: "10:42:15", type: "SPOOF", side: "ASK", size: "15,000", price: "$150.00", message: "체결 2틱 전 15,000개 매도 물량 취소됨 (전형적인 매수 유도 패턴)" },
  { id: 2, time: "10:38:22", type: "LAYERING", side: "BID", size: "22,000", price: "$149.50", message: "하위 5개 호가에 분할 허수 매수벽 형성 후 동시 취소" },
  { id: 3, time: "10:31:05", type: "SPOOF", side: "ASK", size: "12,500", price: "$150.20", message: "대규모 매도벽 형성 후 0.1초 만에 취소 (플래시 봇 의심)" },
];

export default function OrderBookPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6 overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800/50 pb-4 shrink-0 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Radar className="w-6 h-6 text-emerald-400" />
            호가창감지 (Order Book Imbalance)
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            실시간 Level 2 뎁스 차트를 분석하여 1~2초 뒤의 단기 방향성을 예측하고 가짜 호가(Spoofing)를 걸러냅니다.
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] space-y-6">
        
        {/* Top Widgets: Pressure Gauge */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Scale className="w-4 h-4 text-indigo-400" /> 호가 압력 (Order Book Pressure) - SOL
            </h3>
            <div className="text-xs text-slate-400">Total Volume: 142.5K</div>
          </div>
          
          <div className="flex justify-between text-xs mb-2 font-bold">
            <span className="text-emerald-400">Buy Pressure (78%)</span>
            <span className="text-rose-400">Sell Pressure (22%)</span>
          </div>
          <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
            <div className="h-full bg-emerald-500 w-[78%] relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" />
            </div>
            <div className="h-full bg-rose-500 w-[22%]" />
          </div>
          <p className="text-xs text-slate-400 mt-3 text-center">
            현재 매수 잔량이 매도 잔량보다 압도적으로 많습니다. 단기적인 상승 돌파(Breakout) 확률이 매우 높습니다.
          </p>
        </div>

        {/* Charts and Feed Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          
          {/* Depth Chart */}
          <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 flex flex-col min-h-[400px]">
            <h2 className="font-bold text-slate-100 mb-6 flex items-center gap-2">
              실시간 뎁스 차트 (Level 2 Depth)
            </h2>
            <div className="flex-1 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEPTH_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBid" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorAsk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="price" stroke="#475569" fontSize={12} tickFormatter={(val) => `$${val}`} />
                  <YAxis stroke="#475569" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                    labelStyle={{ color: '#94a3b8', fontSize: '12px' }}
                  />
                  <ReferenceLine x={150.15} stroke="#6366f1" strokeDasharray="3 3" />
                  <Area type="step" dataKey="bid" stroke="#10b981" strokeWidth={2} fill="url(#colorBid)" />
                  <Area type="step" dataKey="ask" stroke="#f43f5e" strokeWidth={2} fill="url(#colorAsk)" />
                </AreaChart>
              </ResponsiveContainer>
              {/* Midpoint Label */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-indigo-500/20 text-indigo-400 border border-indigo-500/50 px-3 py-1 rounded-full text-xs font-bold">
                Mid: $150.15
              </div>
            </div>
          </div>

          {/* Spoofing Radar */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
              <h2 className="font-bold text-slate-100 flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-rose-500" /> 가짜 호가 적발 레이더
              </h2>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto">
              {SPOOFING_ALERTS.map((alert) => (
                <div key={alert.id} className="bg-rose-950/10 border border-rose-500/20 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                      {alert.type}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{alert.time}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-200 mb-1">
                    {alert.side === "ASK" ? "매도벽" : "매수벽"} {alert.size}개 취소 ({alert.price})
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {alert.message}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
