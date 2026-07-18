"use client";

import { useState } from "react";
import { ArrowRightLeft, Search, Filter, ArrowUpRight, ArrowDownRight, Clock, Info, CheckCircle2, XCircle, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data
const TRADES_DATA = [
  {
    id: "TRD-1092",
    time: "10:42:15",
    date: "2026. 07. 18",
    symbol: "BTC",
    name: "Bitcoin",
    type: "BUY",
    status: "FILLED",
    price: "$65,400.00",
    shares: 0.285,
    total: "$18,639.00",
    latency: "12ms",
    slippage: "+$2.02",
    reason: "🔥 실시간 트위터 감성 지수 극단적 호조 감지 (Score: 92/100)",
    confidence: "98%",
    chartPoints: "10,12,11,15,14,18,22,20,25",
  },
  {
    id: "TRD-1091",
    time: "09:30:05",
    date: "2026. 07. 18",
    symbol: "ETH",
    name: "Ethereum",
    type: "SELL",
    status: "FILLED",
    price: "$3,410.30",
    shares: 18.5,
    total: "$63,090.55",
    latency: "15ms",
    slippage: "-$1.05",
    reason: "📉 사전 숏 포지션 청산 (시장 하락 모멘텀 약화)",
    confidence: "85%",
    chartPoints: "25,24,20,18,15,16,14,10,12",
  },
  {
    id: "TRD-1090",
    time: "09:15:00",
    date: "2026. 07. 18",
    symbol: "SOL",
    name: "Solana",
    type: "BUY",
    status: "OPEN",
    price: "$155.00",
    shares: 145.16,
    total: "$22,500.00",
    latency: "-",
    slippage: "-",
    reason: "⚖️ 가치투자 밸런싱 목적 지정가 대기",
    confidence: "90%",
    chartPoints: "10,10,11,10,10,11,10,10",
  },
  {
    id: "TRD-1089",
    time: "08:50:11",
    date: "2026. 07. 18",
    symbol: "DOGE",
    name: "Dogecoin",
    type: "BUY",
    status: "CANCELLED",
    price: "$0.124",
    shares: 181451,
    total: "$22,500.00",
    latency: "-",
    slippage: "-",
    reason: "⚠️ 시간 초과에 의한 주문 자동 취소",
    confidence: "-",
    chartPoints: "10,11,15,20,25",
  }
];

export default function TradesPage() {
  const [filter, setFilter] = useState("ALL");

  const filteredTrades = TRADES_DATA.filter(trade => {
    if (filter === "ALL") return true;
    return trade.status === filter;
  });

  // Mini sparkline SVG generator
  const renderSparkline = (pointsStr: string, isBuy: boolean) => {
    const pts = pointsStr.split(',').map(Number);
    const max = Math.max(...pts);
    const min = Math.min(...pts);
    const range = max - min || 1;
    
    // Normalize to 0-20 height, 0-60 width
    const svgPts = pts.map((p, i) => {
      const x = (i / (pts.length - 1)) * 60;
      const y = 20 - ((p - min) / range) * 20;
      return `${x},${y}`;
    }).join(" ");

    const color = isBuy ? "stroke-rose-500" : "stroke-blue-500";
    
    return (
      <svg width="60" height="20" className="overflow-visible">
        <polyline
          points={svgPts}
          fill="none"
          strokeWidth="1.5"
          className={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Draw a dot at the end for the execution point */}
        <circle 
          cx="60" 
          cy={20 - ((pts[pts.length - 1] - min) / range) * 20} 
          r="2.5" 
          className={isBuy ? "fill-rose-500" : "fill-blue-500"} 
        />
      </svg>
    );
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800/50 pb-4 gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <ArrowRightLeft className="w-6 h-6 text-fuchsia-400" />
            주문 내역
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            AI 엔진이 발생시킨 모든 주문의 체결, 대기, 취소 상태와 매매 사유를 확인합니다.
          </p>
        </div>
        
        {/* Search & Actions */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="코인명 또는 심볼 검색..." 
              className="bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-fuchsia-500/50 w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-300 hover:bg-slate-800 transition-colors">
            <Filter className="w-4 h-4" /> 필터
          </button>
        </div>
      </div>

      {/* Segmented Control */}
      <div className="flex gap-2 p-1 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-xl w-fit shrink-0">
        {[
          { id: "ALL", label: "전체 주문" },
          { id: "FILLED", label: "체결 완료" },
          { id: "OPEN", label: "미체결 대기" },
          { id: "CANCELLED", label: "취소/에러" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300",
              filter === tab.id 
                ? "bg-slate-800 text-slate-100 shadow-md" 
                : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/30"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Data Table / Feed Layout */}
      <div className="flex-1 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {filteredTrades.map((trade) => {
            const isBuy = trade.type === "BUY";
            
            return (
              <div key={trade.id} className="bg-slate-950/80 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition-colors group">
                
                {/* Top Row: Info & Rationale */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                      isBuy ? "bg-rose-500/10 text-rose-500 border border-rose-500/20 shadow-rose-500/10" 
                            : "bg-blue-500/10 text-blue-500 border border-blue-500/20 shadow-blue-500/10"
                    )}>
                      {isBuy ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg text-slate-100">{trade.symbol}</span>
                        <span className="text-xs font-medium text-slate-500 bg-slate-900 px-2 py-0.5 rounded-md">{trade.name}</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                        <Clock className="w-3 h-3" /> {trade.date} {trade.time}
                        <span className="text-slate-600">|</span>
                        <span className="font-mono text-slate-500">{trade.id}</span>
                      </div>
                    </div>
                  </div>

                  {/* AI Reasoning Badge */}
                  <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-full group-hover:bg-fuchsia-500/20 transition-colors cursor-help relative group/tooltip">
                    <BrainCircuit className="w-4 h-4 text-fuchsia-400" />
                    <span className="text-xs font-medium text-fuchsia-300">AI 매매 사유</span>
                    
                    {/* Tooltip */}
                    <div className="absolute right-0 top-full mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-2xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-10 translate-y-2 group-hover/tooltip:translate-y-0">
                      <div className="text-sm text-slate-200 leading-relaxed mb-2">{trade.reason}</div>
                      <div className="flex items-center justify-between text-xs border-t border-slate-800 pt-2 mt-2">
                        <span className="text-slate-400">알고리즘 신뢰도</span>
                        <span className="text-fuchsia-400 font-bold">{trade.confidence}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center bg-slate-900/40 rounded-xl p-4">
                  
                  {/* Status */}
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">상태</div>
                    {trade.status === "FILLED" && (
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md text-xs font-bold border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" /> 체결 완료
                      </span>
                    )}
                    {trade.status === "OPEN" && (
                      <span className="inline-flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md text-xs font-bold border border-amber-500/20">
                        <Clock className="w-3.5 h-3.5" /> 미체결 대기
                      </span>
                    )}
                    {trade.status === "CANCELLED" && (
                      <span className="inline-flex items-center gap-1.5 text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md text-xs font-bold border border-slate-700">
                        <XCircle className="w-3.5 h-3.5" /> 취소됨
                      </span>
                    )}
                  </div>

                  {/* Price & Shares */}
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">주문 단가 / 수량</div>
                    <div className="font-mono text-sm text-slate-200">
                      {trade.price} <span className="text-slate-500">×</span> {trade.shares}
                    </div>
                  </div>

                  {/* Total Value */}
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">총 체결/주문 금액</div>
                    <div className="font-mono text-sm font-bold text-slate-100">{trade.total}</div>
                  </div>

                  {/* Tech Stats (Slippage/Latency) */}
                  <div className="hidden md:block">
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">호가 오차 / 핑(Ping)</div>
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "font-mono text-xs font-medium",
                        trade.slippage.includes('+') ? "text-rose-400" : trade.slippage.includes('-') ? "text-blue-400" : "text-slate-400"
                      )}>{trade.slippage}</span>
                      <span className="text-slate-600">|</span>
                      <span className="font-mono text-xs text-slate-400">{trade.latency}</span>
                    </div>
                  </div>

                  {/* Mini Chart */}
                  <div className="hidden md:flex flex-col items-end justify-center">
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1 w-full text-right">체결 타점</div>
                    <div className="px-2">
                      {renderSparkline(trade.chartPoints, isBuy)}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
          
        </div>
      </div>

    </div>
  );
}
