"use client";

import { useState } from "react";
import { Siren, Skull, Flame, Zap, ShieldAlert, Activity, Power, TrendingUp, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const PUMP_RADAR = [
  { id: "KRW-DOGE", name: "Dogecoin", price: "₩245.5", change: "+145.2%", volRatio: "12,500%", hypeScore: 99, status: "EXTREME PUMP" },
  { id: "KRW-SHIB", name: "Shiba Inu", price: "₩0.032", change: "+85.4%", volRatio: "8,200%", hypeScore: 92, status: "PUMP START" },
  { id: "KRW-PEPE", name: "Pepe", price: "₩0.015", change: "+420.0%", volRatio: "25,000%", hypeScore: 100, status: "DUMP IMMINENT" },
  { id: "KRW-WIF", name: "dogwifhat", price: "₩4,250", change: "+60.2%", volRatio: "4,100%", hypeScore: 85, status: "ACCUMULATION" },
];

const DUMP_ALERTS = [
  { id: 1, time: "10:55:02", ticker: "PEPE", message: "상위 1~3호가 매수벽 200억 동시 취소 (전형적인 설거지 패턴)", type: "CRITICAL" },
  { id: 2, time: "10:54:15", ticker: "DOGE", message: "X(Twitter) 'Whale Alert' 고래 지갑에서 업비트로 대규모 이동 감지", type: "WARNING" },
  { id: 3, time: "10:48:30", ticker: "SHIB", message: "익명 지갑에서 바이낸스로 5,000억 개 이동 (덤핑 의심)", type: "WARNING" },
];

export default function AnomalyTradingPage() {
  const [killSwitch, setKillSwitch] = useState(true);

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col overflow-hidden relative">
      
      {/* Danger Zone Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Police Line Warning Banner */}
      <div className="w-full bg-orange-500/20 border-y border-orange-500/50 py-1.5 overflow-hidden shrink-0 relative z-10">
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] flex items-center gap-8 text-orange-400 font-bold text-xs uppercase tracking-widest">
          <span><AlertTriangle className="w-3 h-3 inline pb-0.5" /> DANGER ZONE: HIGH-RISK ANOMALY TRADING</span>
          <span><AlertTriangle className="w-3 h-3 inline pb-0.5" /> FUNDAMENTALS DO NOT APPLY HERE</span>
          <span><AlertTriangle className="w-3 h-3 inline pb-0.5" /> EXPECT EXTREME VOLATILITY</span>
          <span><AlertTriangle className="w-3 h-3 inline pb-0.5" /> SCALPING ALGORITHMS ONLY</span>
          <span><AlertTriangle className="w-3 h-3 inline pb-0.5" /> DANGER ZONE: HIGH-RISK ANOMALY TRADING</span>
          <span><AlertTriangle className="w-3 h-3 inline pb-0.5" /> FUNDAMENTALS DO NOT APPLY HERE</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-red-900/50 pb-4 shrink-0 gap-4">
          <div>
            <h1 className="text-3xl font-black text-rose-500 flex items-center gap-3 drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]">
              <Siren className="w-8 h-8 animate-pulse" />
              펌프앤덤프 감지 (Anomaly Radar)
            </h1>
            <p className="text-sm text-rose-200/70 mt-2 font-medium">
              광기와 선동으로 움직이는 밈(Meme) 코인 전용 격리 구역입니다. AI 스캘핑 로직 외의 접근을 금지합니다.
            </p>
          </div>
          
          {/* Kill Switch Toggle */}
          <div className="bg-red-950/40 border border-red-500/30 p-3 rounded-xl flex items-center gap-4">
            <div>
              <div className="text-xs font-bold text-red-400 flex items-center gap-1"><ShieldAlert className="w-3 h-3" /> AUTO-BAILOUT (킬 스위치)</div>
              <div className="text-[10px] text-red-300/50">설거지 패턴 감지 시 전량 시장가 매도</div>
            </div>
            <button 
              onClick={() => setKillSwitch(!killSwitch)}
              className={cn(
                "relative w-14 h-8 rounded-full transition-colors border shadow-inner",
                killSwitch ? "bg-red-500 border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]" : "bg-slate-800 border-slate-700"
              )}
            >
              <div className={cn(
                "absolute top-1 w-6 h-6 rounded-full bg-white transition-transform flex items-center justify-center",
                killSwitch ? "left-7" : "left-1"
              )}>
                <Power className={cn("w-3 h-3", killSwitch ? "text-red-500" : "text-slate-400")} />
              </div>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in zoom-in-95 duration-500">
          
          {/* Pump Radar Table */}
          <div className="lg:col-span-2 bg-black/40 backdrop-blur-md border border-red-900/50 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-red-900/50 bg-red-950/20 flex justify-between items-center">
              <h2 className="font-bold text-rose-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" /> 이상 급등/작전 포착 레이더
              </h2>
              <span className="text-xs font-bold bg-orange-500/20 text-orange-400 px-2 py-1 rounded-md border border-orange-500/30 animate-pulse">
                LIVE SCANNING
              </span>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-red-950/40 text-red-200/50">
                  <tr>
                    <th className="px-4 py-3 font-medium">Ticker</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Change</th>
                    <th className="px-4 py-3 font-medium">Vol Ratio</th>
                    <th className="px-4 py-3 font-medium">Hype Score</th>
                    <th className="px-4 py-3 font-medium">AI Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-900/30">
                  {PUMP_RADAR.map((row) => (
                    <tr key={row.id} className="hover:bg-red-900/20 transition-colors">
                      <td className="px-4 py-4 cursor-pointer hover:bg-red-900/40" onClick={() => window.dispatchEvent(new CustomEvent('open-chart', { detail: { ticker: row.id } }))}>
                        <div className="font-black text-slate-100 text-lg hover:text-cyan-400 transition-colors">{row.id}</div>
                        <div className="text-[10px] text-slate-500">{row.name}</div>
                      </td>
                      <td className="px-4 py-4 font-mono font-bold text-slate-200">{row.price}</td>
                      <td className="px-4 py-4 font-mono font-bold text-emerald-400 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" /> {row.change}
                      </td>
                      <td className="px-4 py-4 font-mono font-bold text-orange-400">{row.volRatio}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-orange-500 to-red-500" style={{ width: `${row.hypeScore}%` }} />
                          </div>
                          <span className="text-xs font-bold text-red-400">{row.hypeScore}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={cn(
                          "px-2 py-1 text-[10px] font-black rounded border tracking-wider",
                          row.status === "DUMP IMMINENT" ? "bg-red-500/20 text-red-400 border-red-500/50 animate-pulse" :
                          row.status === "EXTREME PUMP" ? "bg-orange-500/20 text-orange-400 border-orange-500/50" :
                          "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        )}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dump Alerts (Death Note) */}
          <div className="bg-black/40 backdrop-blur-md border border-red-900/50 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-red-900/50 bg-red-950/20">
              <h2 className="font-bold text-rose-400 flex items-center gap-2">
                <Skull className="w-4 h-4" /> 세력 이탈(설거지) 데스노트
              </h2>
            </div>
            <div className="p-4 space-y-3 overflow-y-auto">
              {DUMP_ALERTS.map((alert) => (
                <div key={alert.id} className="bg-red-950/30 border border-red-500/20 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className={cn(
                      "text-[10px] font-black px-2 py-0.5 rounded border tracking-widest",
                      alert.type === "CRITICAL" ? "bg-red-500 text-white border-red-400 animate-pulse" : "bg-orange-500/20 text-orange-400 border-orange-500/50"
                    )}>
                      {alert.type}
                    </span>
                    <span className="text-[10px] text-red-300/50 font-mono flex items-center gap-1">
                      <Activity className="w-3 h-3" /> {alert.time}
                    </span>
                  </div>
                  <div className="text-sm font-black text-rose-300 mb-1">
                    [{alert.ticker}] 징후 포착
                  </div>
                  <p className="text-xs text-rose-200/70 leading-relaxed">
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
