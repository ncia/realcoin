"use client";

import React, { useEffect, useState } from "react";
import { X, LineChart, TrendingUp, TrendingDown, BookOpen, Clock, AlertTriangle, ShieldCheck, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

// Mock Data for Chart
const generateMockChartData = (ticker: string) => {
  let base = ticker === "TSLA" ? 250 : ticker === "NVDA" ? 110 : 50;
  return Array.from({ length: 40 }).map((_, i) => {
    base = base + (Math.random() - 0.45) * 5;
    return { time: `10:${i < 10 ? '0'+i : i}`, price: Number(base.toFixed(2)) };
  });
};

export function GlobalChartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [ticker, setTicker] = useState("");
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const handleOpenChart = (e: Event) => {
      const customEvent = e as CustomEvent<{ ticker: string }>;
      setTicker(customEvent.detail.ticker);
      setChartData(generateMockChartData(customEvent.detail.ticker));
      setIsOpen(true);
    };

    window.addEventListener("open-chart", handleOpenChart);
    return () => window.removeEventListener("open-chart", handleOpenChart);
  }, []);

  if (!isOpen) return null;

  const isUp = chartData.length > 0 && chartData[chartData.length - 1].price >= chartData[0].price;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full max-w-2xl bg-slate-950 border-l border-slate-800 shadow-2xl z-50 flex flex-col animate-in slide-in-from-right-full duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800/80 bg-slate-900/50">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-black text-slate-100">{ticker}</h2>
            <div className="flex flex-col">
              <span className={cn("text-xl font-bold flex items-center gap-1", isUp ? "text-emerald-400" : "text-rose-400")}>
                {isUp ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                ${chartData.length > 0 ? chartData[chartData.length - 1].price.toFixed(2) : "0.00"}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Live Market Data (Kiwoom API)
              </span>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          
          {/* Chart Section */}
          <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-4 h-[300px] flex flex-col relative">
            <div className="flex justify-between items-center mb-4 z-10">
              <h3 className="font-bold text-slate-300 flex items-center gap-2">
                <LineChart className="w-4 h-4 text-indigo-400" /> 실시간 틱 차트 (Tick Chart)
              </h3>
              <div className="flex gap-2">
                {['1m', '5m', '15m', '1D'].map(tf => (
                  <button key={tf} className="text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700">
                    {tf}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isUp ? "#10b981" : "#f43f5e"} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={isUp ? "#10b981" : "#f43f5e"} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" hide />
                  <YAxis domain={['auto', 'auto']} hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
                    itemStyle={{ color: isUp ? "#10b981" : "#f43f5e", fontWeight: 'bold' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke={isUp ? "#10b981" : "#f43f5e"} 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Briefing Section */}
          <div>
            <h3 className="font-bold text-slate-200 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" /> AI 종목 심층 분석 브리핑
            </h3>
            <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-2xl p-5 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[50px] rounded-full pointer-events-none" />
              
              <div className="flex items-start gap-3">
                <div className="bg-indigo-500/20 p-2 rounded-lg shrink-0">
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-200 mb-1">테크니컬(Technical) 진단</h4>
                  <p className="text-xs text-indigo-100/70 leading-relaxed">
                    현재 일봉상 MACD 데드크로스가 발생했으나, 키움증권 호가창 분석 결과 하위 3호가에 두터운 매수벽(Bid Wall)이 존재하여 단기 지지선이 매우 강력합니다. 스마트머니 다크풀 유입이 확인되었습니다.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-indigo-500/10">
                <div className="bg-rose-500/20 p-2 rounded-lg shrink-0">
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-200 mb-1">센티먼트(Sentiment) 및 거시 리스크</h4>
                  <p className="text-xs text-rose-100/70 leading-relaxed">
                    최근 24시간 내 소셜 미디어(Reddit, X) 언급량이 300% 폭증하며 단기 과열 양상을 보이고 있습니다. 내일 밤 예정된 미국 CPI 지표 발표 전까지는 비중 축소를 권장합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Event Log Section */}
          <div>
            <h3 className="font-bold text-slate-200 mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" /> 과거 AI 매매 기록 (Trading Memory)
            </h3>
            <div className="space-y-3">
              {[
                { date: "2026-07-15", action: "BUY", price: "$105.20", reason: "골든크로스 및 기관 블록딜 포착" },
                { date: "2026-07-10", action: "SELL", price: "$102.50", reason: "단기 저항선 도달에 따른 기계적 익절" },
              ].map((log, idx) => (
                <div key={idx} className="flex items-center justify-between bg-slate-900/50 border border-slate-800 rounded-xl p-3">
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "text-[10px] font-black px-2 py-1 rounded",
                      log.action === "BUY" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                    )}>
                      {log.action}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-300">{log.price}</div>
                      <div className="text-[10px] text-slate-500">{log.date}</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 max-w-[200px] text-right">
                    {log.reason}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800/80 bg-slate-900/50 flex gap-3">
          <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all">
            즉시 매수 (BUY)
          </button>
          <button className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-black py-3 rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.3)] transition-all">
            즉시 매도 (SELL)
          </button>
        </div>

      </div>
    </>
  );
}
