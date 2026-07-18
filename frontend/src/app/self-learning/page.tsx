"use client";

import { useState } from "react";
import { Brain, ThumbsUp, ThumbsDown, MessageSquare, Database, Sparkles, TrendingUp, TrendingDown, Target, ShieldCheck, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data: Daily Reflections (US & KR)
const REFLECTIONS = [
  {
    id: 1,
    market: "GLOBAL",
    marketTag: "BINANCE",
    ticker: "DOGEUSDT",
    type: "FAIL",
    date: "2026.07.17",
    pnl: "-3.2%",
    action: "BUY",
    rationale: "일론 머스크의 도지코인 언급 긍정 트윗 스코어(95점)를 기반으로 시장가 매수 진입.",
    reflection: "트윗 감성 스코어에 지나치게 가중치를 두었음. 매수 진입 시점의 바이낸스 매수 호가(Bid Depth)가 텅 비어있어, 소규모 매도 물량에도 가격이 급락함. 일시적 펌핑에 당함.",
    newRule: "감성 스코어가 90점 이상이더라도, 호가창(Level 2)의 양방향 뎁스 비율이 1:1 이상 받쳐주지 않으면 진입 보류.",
    userFeedback: null
  },
  {
    id: 2,
    market: "LOCAL",
    marketTag: "UPBIT",
    ticker: "KRW-SOL",
    type: "SUCCESS",
    date: "2026.07.17",
    pnl: "+5.8%",
    action: "BUY",
    rationale: "바이낸스 대비 김치프리미엄 하락 포착 및 업비트 내 거래대금 1위 탈환 모멘텀 확인 후 배팅.",
    reflection: "업비트 특유의 김치 프리미엄 쏠림 현상을 정확히 포착함. 특히 새벽 2시 거래소 입금 감소와 함께 세력 매수 유입이 핵심 시그널이었음.",
    newRule: "업비트 알트코인 매매 시, 새벽 시간대 펌핑 수급 강도를 기본 진입 필터로 승격시킴.",
    userFeedback: "👍 수급 분석 좋았음. 앞으로도 거래대금 1위 코인은 김프 변화율에 가중치를 더 둬라."
  },
  {
    id: 3,
    market: "GLOBAL",
    marketTag: "BINANCE",
    ticker: "PEPEUSDT",
    type: "FAIL",
    date: "2026.07.16",
    pnl: "-1.5%",
    action: "SELL (Short)",
    rationale: "RSI 85 초과로 극단적 과매수(Overbought) 판단 후 숏(Short) 진입.",
    reflection: "강력한 알트코인 메타 펌핑 장세에서 단순 보조지표(RSI) 역추세 매매는 청산 행위임. 펀딩비(Funding Rate) 팩터를 무시한 기계적 숏 진입 오류.",
    newRule: "알트코인 메타 펌핑 시 보조지표 과매수 신호만으로 숏 진입 금지. 하락 다이버전스 컨펌 필수.",
    userFeedback: null
  }
];

// Mock Data: Active Rules in Vector DB
const RULES_DB = [
  { id: "R-042", market: "GLOBAL", title: "CPI 발표 전 펀딩비 관망", desc: "CPI/FOMC 등 메크로 발표 전후로는 바이낸스 펀딩비 왜곡이 심하므로 고배율 진입 금지.", impact: "+12.4% 승률 기여" },
  { id: "R-089", market: "LOCAL", title: "업비트 아침 9시 경주마 필터", desc: "오전 9시 땡 치고 급등하는 잡코인은 9시 15분까지 추격 매수 금지 (설거지 확률 높음).", impact: "+8.1% 승률 기여" },
  { id: "R-112", market: "GLOBAL", title: "스푸핑(Spoofing) 호가 회피", desc: "매도벽 대비 매수벽이 3배 이상 두껍지만 실제 시장가 체결 강도가 약할 경우 가짜 호가로 간주하고 진입 취소.", impact: "-5.2% 손실 방어" }
];

export default function SelfLearningPage() {
  const [feedbackInput, setFeedbackInput] = useState<{ [key: number]: string }>({});
  const [reflections, setReflections] = useState(REFLECTIONS);

  const submitFeedback = (id: number) => {
    if (!feedbackInput[id]) return;
    setReflections(prev => prev.map(r => 
      r.id === id ? { ...r, userFeedback: `[대표님 피드백] ${feedbackInput[id]}` } : r
    ));
    setFeedbackInput({ ...feedbackInput, [id]: "" });
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6 overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800/50 pb-4 shrink-0 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Brain className="w-6 h-6 text-indigo-400" />
            머신 러닝 (Machine Learning)
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            업비트(KRW 마켓)과 바이낸스(USDT 마켓) 양대 시장에서 AI가 매일 스스로 매매 내역을 복기하고, 오답 노트를 작성하며 진화합니다.
          </p>
        </div>
        <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1.5 rounded-lg border border-indigo-500/20 text-xs font-bold flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> AI 파라미터 미세조정 중 (RLHF)
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] space-y-8">
        
        {/* Daily Reflections Section */}
        <div>
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-slate-400" /> 오늘장 매매 복기 및 오답노트
          </h2>
          <div className="space-y-4">
            {reflections.map((item) => (
              <div key={item.id} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden flex flex-col lg:flex-row">
                
                {/* AI Analysis Side */}
                <div className="flex-1 p-5 border-b lg:border-b-0 lg:border-r border-slate-800/50">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-[10px] font-black px-2 py-0.5 rounded tracking-wider",
                        item.market === "US" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"
                      )}>
                        {item.marketTag}
                      </span>
                      <span className="font-bold text-slate-200">{item.ticker}</span>
                      <span className="text-xs text-slate-500 ml-2">{item.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-sm font-bold flex items-center gap-1", item.type === "SUCCESS" ? "text-emerald-400" : "text-rose-400")}>
                        {item.type === "SUCCESS" ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {item.pnl}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4">
                    <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800/50">
                      <div className="text-[10px] text-slate-500 mb-1 font-bold">진입 사유 (Rationale)</div>
                      <p className="text-xs text-slate-300">{item.rationale}</p>
                    </div>
                    <div className="bg-indigo-950/20 rounded-lg p-3 border border-indigo-500/20">
                      <div className="text-[10px] text-indigo-400 mb-1 font-bold">AI 자가 복기 (Self-Reflection)</div>
                      <p className="text-xs text-indigo-200/80">{item.reflection}</p>
                    </div>
                    <div className="bg-emerald-950/20 rounded-lg p-3 border border-emerald-500/20">
                      <div className="text-[10px] text-emerald-400 mb-1 font-bold">새로운 룰 도출 (Extracted Rule)</div>
                      <p className="text-xs text-emerald-200/80 font-medium">✨ {item.newRule}</p>
                    </div>
                  </div>
                </div>

                {/* Human Feedback Side (RLHF) */}
                <div className="w-full lg:w-80 bg-slate-950/30 p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" /> 대표님 피드백 (RLHF)
                    </div>
                    
                    {item.userFeedback ? (
                      <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50 relative">
                        <div className="absolute -top-2 -left-2 bg-indigo-500 text-white rounded-full p-1 shadow-lg">
                          <Brain className="w-3 h-3" />
                        </div>
                        <p className="text-xs text-slate-300 ml-2">{item.userFeedback}</p>
                        <p className="text-[10px] text-emerald-400 mt-2 ml-2">✅ AI 파라미터에 반영되었습니다.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <textarea 
                          placeholder="AI의 복기나 새로운 룰에 대해 피드백을 남겨주시면 학습에 반영됩니다."
                          className="w-full h-20 bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 resize-none focus:outline-none focus:border-indigo-500/50 placeholder:text-slate-600"
                          value={feedbackInput[item.id] || ""}
                          onChange={(e) => setFeedbackInput({...feedbackInput, [item.id]: e.target.value})}
                        />
                        <div className="flex gap-2">
                          <button 
                            className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold py-1.5 rounded transition-colors"
                            onClick={() => submitFeedback(item.id)}
                          >
                            피드백 전송
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Vector Memory DB Section */}
        <div>
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-slate-400" /> 학습된 투자 원칙 (Memory DB)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RULES_DB.map((rule) => (
              <div key={rule.id} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/30 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <span className={cn(
                    "text-[10px] font-black px-2 py-0.5 rounded tracking-wider",
                    rule.market === "US" ? "bg-blue-500/20 text-blue-400" : "bg-red-500/20 text-red-400"
                  )}>
                    {rule.market}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{rule.id}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-200 mb-2">{rule.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{rule.desc}</p>
                <div className="pt-3 border-t border-slate-800/50 flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                  <ShieldCheck className="w-3 h-3" /> {rule.impact}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
