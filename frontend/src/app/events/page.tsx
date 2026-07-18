"use client";

import { useState } from "react";
import { Newspaper, MonitorPlay, Landmark, MessageCircle, TrendingUp, TrendingDown, Minus, Zap, Flame, Clock, BrainCircuit, Filter, ChevronRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for Events
const EVENTS = [
  {
    id: "EVT-001",
    time: "방금 전",
    source: "Whale Alert",
    sourceIcon: Landmark,
    sourceColor: "text-blue-400",
    title: "미국 비트코인 현물 ETF 5억 달러 순유입",
    tldr: "비트코인 현물 ETF에 대규모 자금이 유입되며 기관의 매수세가 재확인되었습니다. 9월 금리 인하 기대감과 맞물려 추가 상승 가능성이 높습니다.",
    sentiment: "BULLISH", // BULLISH, BEARISH, NEUTRAL
    impact: 95, // 0-100
    action: "BTC, ETH 비중 확대 (추격 매수 주문 3건 발생)",
    keywords: ["ETF", "기관매수", "유입"]
  },
  {
    id: "EVT-002",
    time: "15분 전",
    source: "Onchain Data",
    sourceIcon: Newspaper,
    sourceColor: "text-slate-300",
    title: "마운트곡스(Mt.Gox) 10,000 BTC 상환 지갑 이동 포착",
    tldr: "마운트곡스 채권자 상환용으로 추정되는 대규모 비트코인이 거래소 지갑으로 이동했습니다. 단기 덤핑 우려로 변동성이 확대될 수 있습니다.",
    sentiment: "BEARISH",
    impact: 82,
    action: "비트코인 롱 포지션 일부 청산 및 관망",
    keywords: ["마운트곡스", "덤핑우려", "온체인"]
  },
  {
    id: "EVT-003",
    time: "1시간 전",
    source: "Crypto News",
    sourceIcon: MonitorPlay,
    sourceColor: "text-red-500",
    title: "SEC, 새로운 알트코인 증권성 조사 착수 루머 확산",
    tldr: "미국 증권거래위원회(SEC)가 디파이 토큰들을 중심으로 새로운 증권성 조사를 준비 중이라는 루머가 돌고 있습니다. 관련 알트코인들이 약세입니다.",
    sentiment: "BEARISH",
    impact: 45,
    action: null,
    keywords: ["SEC", "규제", "디파이"]
  },
  {
    id: "EVT-004",
    time: "2시간 전",
    source: "SNS (Twitter)",
    sourceIcon: MessageCircle,
    sourceColor: "text-sky-400",
    title: "업비트(Upbit), 새로운 밈코인 상장 공시 발표 임박",
    tldr: "업비트가 밈코인 카테고리의 새로운 프로젝트 상장을 검토 중이라는 소식이 X(트위터) 인플루언서들을 통해 확산 중입니다.",
    sentiment: "BULLISH",
    impact: 60,
    action: null,
    keywords: ["업비트상장", "밈코인", "호재루머"]
  }
];

const TRENDING_KEYWORDS = [
  { word: "ETF유입", count: 1, trend: "up" },
  { word: "비트코인", count: 2, trend: "up" },
  { word: "마운트곡스", count: 3, trend: "down" },
  { word: "이더리움", count: 4, trend: "neutral" },
  { word: "SEC", count: 5, trend: "down" },
];

export default function EventsPage() {
  const [filter, setFilter] = useState("ALL");

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6 overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800/50 pb-4 shrink-0 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Activity className="w-6 h-6 text-fuchsia-400" />
            실시간 이벤트 인텔리전스
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            AI가 전 세계 뉴스, 지표, SNS를 24시간 분석하여 시장의 방향성과 핵심 인사이트를 추출합니다.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-300 hover:bg-slate-800 transition-colors">
            <Filter className="w-4 h-4" /> 소스 필터
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8 min-h-0">
        
        {/* Left: Events Feed */}
        <div className="flex-1 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {EVENTS.map((evt) => {
            const isHighImpact = evt.impact >= 80;
            const isBullish = evt.sentiment === "BULLISH";
            const isBearish = evt.sentiment === "BEARISH";

            return (
              <div 
                key={evt.id} 
                className={cn(
                  "bg-slate-900/50 backdrop-blur-xl border rounded-2xl p-6 transition-all relative overflow-hidden group",
                  isHighImpact ? "border-fuchsia-500/50 shadow-[0_0_15px_rgba(217,70,239,0.15)]" : "border-slate-800 hover:border-slate-700"
                )}
              >
                {/* High Impact Background Glow */}
                {isHighImpact && (
                  <div className="absolute right-0 top-0 w-64 h-64 bg-fuchsia-500/5 blur-[80px] rounded-full pointer-events-none" />
                )}

                <div className="flex items-start justify-between gap-4 mb-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                      <evt.sourceIcon className={cn("w-5 h-5", evt.sourceColor)} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-200">{evt.source}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {evt.time}</span>
                      </div>
                      {/* Sentiment & Impact */}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn(
                          "text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1",
                          isBullish ? "bg-emerald-500/10 text-emerald-400" : isBearish ? "bg-rose-500/10 text-rose-400" : "bg-slate-800 text-slate-300"
                        )}>
                          {isBullish ? <TrendingUp className="w-3 h-3" /> : isBearish ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                          {evt.sentiment}
                        </span>
                        <span className={cn(
                          "text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 border",
                          isHighImpact ? "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30" : "bg-slate-950 text-slate-400 border-slate-800"
                        )}>
                          <Zap className="w-3 h-3" /> IMPACT: {evt.impact}/100
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-slate-100 mb-2 leading-tight group-hover:text-fuchsia-400 transition-colors">
                    {evt.title}
                  </h3>
                  
                  {/* AI TL;DR */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-4 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
                    <div className="flex items-start gap-3">
                      <BrainCircuit className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-indigo-400 mb-1">AI TL;DR</div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {evt.tldr}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Keywords & Action */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                    <div className="flex gap-2">
                      {evt.keywords.map(kw => (
                        <span key={kw} className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded-md border border-slate-800">
                          #{kw}
                        </span>
                      ))}
                    </div>
                    
                    {evt.action && (
                      <div className="flex items-center gap-2 text-xs font-bold text-fuchsia-400 bg-fuchsia-500/10 px-3 py-1.5 rounded-lg border border-fuchsia-500/20">
                        <Zap className="w-4 h-4" />
                        시스템 액션 발생: {evt.action}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Trending Widgets */}
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 mb-4 border-b border-slate-800/50 pb-3">
              <Flame className="w-4 h-4 text-rose-500" /> 실시간 급등 키워드
            </h3>
            <div className="space-y-3">
              {TRENDING_KEYWORDS.map((item, idx) => (
                <div key={item.word} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-500 w-4">{idx + 1}</span>
                    <span className="text-sm font-medium text-slate-300 group-hover:text-fuchsia-400 transition-colors">{item.word}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.trend === "up" && <TrendingUp className="w-3 h-3 text-emerald-500" />}
                    {item.trend === "down" && <TrendingDown className="w-3 h-3 text-rose-500" />}
                    {item.trend === "neutral" && <Minus className="w-3 h-3 text-slate-500" />}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-5 py-2 text-xs font-bold text-indigo-400 bg-indigo-500/10 rounded-lg hover:bg-indigo-500/20 transition-colors">
              키워드 상세 분석
            </button>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
             <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 mb-4 border-b border-slate-800/50 pb-3">
              <Activity className="w-4 h-4 text-indigo-400" /> 시장 센티먼트 요약
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">전체 감성 지수</span>
                  <span className="text-emerald-400 font-bold">Bullish (68%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden flex">
                  <div className="h-full bg-emerald-500 w-[68%]" />
                  <div className="h-full bg-slate-600 w-[12%]" />
                  <div className="h-full bg-rose-500 w-[20%]" />
                </div>
              </div>
              
              <div className="pt-2 text-xs text-slate-400 leading-relaxed">
                현재 시장은 비트코인 현물 ETF 유입세에 긍정적으로 반응 중이며, 메이저 코인에서 알트코인으로의 순환매가 감지됩니다.
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
