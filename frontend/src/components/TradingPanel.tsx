"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Power, ShieldAlert, X, Activity, TrendingUp, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

type StrategyType = "aggressive" | "stable" | "conservative" | "smart";

export function TradingPanel() {
  const [krAiActive, setKrAiActive] = useState(false);
  const [usAiActive, setUsAiActive] = useState(false);
  
  const [krStrategy, setKrStrategy] = useState<StrategyType>("stable");
  const [usStrategy, setUsStrategy] = useState<StrategyType>("stable");
  const [isSmartPanelOpen, setIsSmartPanelOpen] = useState(false);

  const getStrategyColor = (strategy: StrategyType) => {
    switch (strategy) {
      case "aggressive": return "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]";
      case "stable": return "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]";
      case "conservative": return "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]";
      case "smart": return "bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.8)]";
    }
  };

  const StrategySelector = ({ value, onChange }: { value: StrategyType, onChange: (val: StrategyType) => void }) => (
    <div className="flex bg-slate-900/50 border border-slate-800/50 rounded-lg p-1 mt-2 mb-2">
      {[
        { id: "aggressive", label: "⚡ 공격" },
        { id: "stable", label: "🛡️ 안정" },
        { id: "conservative", label: "🧊 보수" },
        { id: "smart", label: "🧬 스마트" }
      ].map((s) => (
        <button
          key={s.id}
          onClick={() => {
            onChange(s.id as StrategyType);
            if (s.id === "smart") setIsSmartPanelOpen(true);
          }}
          className={cn(
            "flex-1 text-[10px] font-medium py-1.5 rounded-md transition-all whitespace-nowrap",
            value === s.id 
              ? "bg-slate-800 text-slate-100 shadow-sm" 
              : "text-slate-500 hover:text-slate-300"
          )}
        >
          {s.label}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <Card className="h-full flex flex-col border-slate-800/50 relative overflow-hidden bg-slate-950">
        <CardHeader className="pb-4 border-b border-slate-800/50">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-lg font-semibold tracking-tight text-slate-100">AI Command Center</CardTitle>
              <CardDescription className="text-xs mt-1 text-slate-500">듀얼 마켓 자동 매매 제어</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col pt-4 gap-4">
          
          {/* KOR AI Engine */}
          <div className="flex flex-col">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[14px]">🇰🇷</span>
                <span className="text-xs font-semibold text-slate-400">KOR AI ENGINE</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Allocated: ₩500,000,000</span>
            </div>
            
            <StrategySelector value={krStrategy} onChange={setKrStrategy} />

            <button
              onClick={() => setKrAiActive(!krAiActive)}
              className={cn(
                "w-full h-12 rounded-xl flex items-center justify-between px-5 transition-all duration-300 border active:scale-[0.98]",
                krAiActive 
                  ? "bg-slate-900 border-slate-700 shadow-inner" 
                  : "bg-slate-950 border-slate-800 hover:border-slate-700"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", krAiActive ? getStrategyColor(krStrategy) : "bg-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.3)]")} />
                <span className={cn("text-sm font-bold tracking-widest", krAiActive ? "text-slate-100" : "text-amber-500/80")}>
                  {krAiActive ? "SYSTEM ACTIVE" : "SYSTEM STANDBY"}
                </span>
              </div>
              <div className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full transition-colors",
                krAiActive ? "bg-slate-800 text-slate-300" : "bg-slate-900 text-slate-600"
              )}>
                <Power className="w-4 h-4" />
              </div>
            </button>
          </div>

          {/* US AI Engine */}
          <div className="flex flex-col">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[14px]">🇺🇸</span>
                <span className="text-xs font-semibold text-slate-400">US AI ENGINE</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Allocated: $450,000</span>
            </div>
            
            <StrategySelector value={usStrategy} onChange={setUsStrategy} />

            <button
              onClick={() => setUsAiActive(!usAiActive)}
              className={cn(
                "w-full h-12 rounded-xl flex items-center justify-between px-5 transition-all duration-300 border active:scale-[0.98]",
                usAiActive 
                  ? "bg-slate-900 border-slate-700 shadow-inner" 
                  : "bg-slate-950 border-slate-800 hover:border-slate-700"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", usAiActive ? getStrategyColor(usStrategy) : "bg-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.3)]")} />
                <span className={cn("text-sm font-bold tracking-widest", usAiActive ? "text-slate-100" : "text-amber-500/80")}>
                  {usAiActive ? "SYSTEM ACTIVE" : "SYSTEM STANDBY"}
                </span>
              </div>
              <div className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full transition-colors",
                usAiActive ? "bg-slate-800 text-slate-300" : "bg-slate-900 text-slate-600"
              )}>
                <Power className="w-4 h-4" />
              </div>
            </button>
          </div>

          {/* Live Portfolio Gauge */}
          <div className="flex flex-col gap-2 mt-auto">
            <div className="flex justify-between items-center px-1">
              <span className="text-[10px] text-slate-500 font-medium">PORTFOLIO WEIGHT</span>
              <span className="text-[10px] text-slate-500 font-mono">KR 45% / US 55%</span>
            </div>
            <div className="h-2 w-full flex rounded-full overflow-hidden bg-slate-900 border border-slate-800">
              <div className="h-full bg-indigo-500/80 transition-all duration-1000" style={{ width: "45%" }} />
              <div className="h-full bg-emerald-500/80 transition-all duration-1000" style={{ width: "55%" }} />
            </div>
          </div>

          {/* Global Kill Switch */}
          <button 
            className="group relative w-full h-12 rounded-xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 overflow-hidden transition-all duration-300 active:scale-[0.98]"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjwvcmVjdD4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSI+PC9wYXRoPgo8L3N2Zz4=')] opacity-0 group-hover:opacity-20 transition-opacity bg-rose-500/10" />
            <div className="flex items-center justify-center gap-2 relative z-10">
              <ShieldAlert className="w-4 h-4 text-slate-500 group-hover:text-rose-500 transition-colors" />
              <span className="text-xs font-bold tracking-widest text-slate-500 group-hover:text-rose-500 transition-colors">
                EMERGENCY STOP
              </span>
            </div>
          </button>
        </CardContent>
      </Card>

      <SmartBlendSheet isOpen={isSmartPanelOpen} onClose={() => setIsSmartPanelOpen(false)} />
    </>
  );
}

// --- Smart Blend Side Sheet --- //

const SECTORS = [
  { id: "theme", label: "🎭 정치/테마", color: "bg-rose-500/20 text-rose-400 border-rose-500/30" },
  { id: "ai", label: "🤖 AI/로봇", color: "bg-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/30" },
  { id: "bio", label: "💊 바이오/임상", color: "bg-violet-500/20 text-violet-400 border-violet-500/30" },
  { id: "ev", label: "🔋 2차전지", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  { id: "div", label: "🏦 금융/배당", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { id: "infra", label: "🏠 부동산/인프라", color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
];

function SmartBlendSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [selectedSectors, setSelectedSectors] = useState<string[]>(["theme", "ai", "div"]);
  const [isAutopilot, setIsAutopilot] = useState(false);

  const toggleSector = (id: string) => {
    if (isAutopilot) return;
    setSelectedSectors(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const radarData = isAutopilot
    ? [
        { subject: 'Risk', A: 95, fullMark: 100 },
        { subject: 'Turnover', A: 85, fullMark: 100 },
        { subject: 'Growth', A: 90, fullMark: 100 },
        { subject: 'Dividend', A: 10, fullMark: 100 },
        { subject: 'Defense', A: 20, fullMark: 100 },
      ]
    : [
        { subject: 'Risk', A: selectedSectors.includes('theme') ? 90 : 50, fullMark: 100 },
        { subject: 'Turnover', A: selectedSectors.includes('ai') ? 80 : 40, fullMark: 100 },
        { subject: 'Growth', A: selectedSectors.includes('ev') || selectedSectors.includes('bio') ? 85 : 50, fullMark: 100 },
        { subject: 'Dividend', A: selectedSectors.includes('div') ? 90 : 30, fullMark: 100 },
        { subject: 'Defense', A: selectedSectors.includes('infra') || selectedSectors.includes('div') ? 85 : 40, fullMark: 100 },
      ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className={cn("fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0 pointer-events-none")} 
        onClick={onClose}
      />
      
      {/* Side Panel */}
      <div className={cn(
        "fixed top-0 right-0 h-full w-[400px] max-w-[90vw] bg-slate-950 border-l border-slate-800 shadow-2xl z-50 transition-transform duration-500 ease-out flex flex-col",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-fuchsia-500/20 flex items-center justify-center border border-fuchsia-500/30">
              <Activity className="w-4 h-4 text-fuchsia-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">스마트 배합 모드</h2>
              <p className="text-xs text-slate-500">Omni-Strategy AI Quant</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-full transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto space-y-8">
          
          {/* Radar Chart */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-300">실시간 성향 분석</h3>
            <div className="h-[250px] bg-slate-900/50 rounded-xl border border-slate-800/50 flex items-center justify-center p-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Strategy" dataKey="A" stroke="#e879f9" fill="#e879f9" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Autopilot Mode Toggle */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
            <div className="flex-1 space-y-1">
              <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                시즌별 테마 오토파일럿
                {isAutopilot && <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>}
              </h3>
              <p className="text-xs text-slate-400">
                현재 시장 주도주를 실시간 감지하여 포트폴리오를 자동 리밸런싱합니다.
              </p>
            </div>
            <button
              onClick={() => setIsAutopilot(!isAutopilot)}
              className={cn(
                "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                isAutopilot ? "bg-emerald-500" : "bg-slate-700"
              )}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ease-in-out",
                  isAutopilot ? "translate-x-5" : "translate-x-0"
                )}
              />
            </button>
          </div>

          {/* Sector Selection */}
          <div className={cn("space-y-3 transition-opacity", isAutopilot ? "opacity-30 pointer-events-none" : "opacity-100")}>
            <h3 className="text-sm font-semibold text-slate-300">타겟 섹터 수동 선택</h3>
            <div className="flex flex-wrap gap-2">
              {SECTORS.map((sector) => {
                const isSelected = selectedSectors.includes(sector.id);
                return (
                  <button
                    key={sector.id}
                    onClick={() => toggleSector(sector.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
                      isSelected ? sector.color : "bg-slate-900 text-slate-500 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    {sector.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core Blend Result */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-300">AI 코어 배합 결과</h3>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-rose-400"><TrendingUp className="w-3 h-3"/> 공격적 코어</span>
                  <span className="text-slate-300">{isAutopilot ? "70%" : "45%"}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: isAutopilot ? "70%" : "45%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-emerald-400"><Activity className="w-3 h-3"/> 안정적 코어</span>
                  <span className="text-slate-300">{isAutopilot ? "20%" : "35%"}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: isAutopilot ? "20%" : "35%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-cyan-400"><ShieldCheck className="w-3 h-3"/> 보수적 코어</span>
                  <span className="text-slate-300">{isAutopilot ? "10%" : "20%"}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: isAutopilot ? "10%" : "20%" }} />
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-500 leading-relaxed text-center mt-4">
              {isAutopilot ? (
                <div className="flex items-center justify-center gap-2 text-emerald-400 font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  오토파일럿 가동 중: 현재 시장 주도주 집중 매집
                </div>
              ) : (
                <>🤖 현재 세팅은 하이리스크 테마를 추종하면서도 배당주로 하방을 방어하는 <br/><span className="text-fuchsia-400 font-medium">하이브리드 모멘텀</span> 성향입니다.</>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-950">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold rounded-xl transition-colors shadow-[0_0_20px_rgba(192,38,211,0.2)]"
          >
            이 배합으로 AI 가동 준비
          </button>
        </div>
      </div>
    </>
  );
}
