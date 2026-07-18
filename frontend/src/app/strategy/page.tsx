"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Zap, Clock, TrendingUp, Anchor, Activity, ShieldCheck, Flame, Sparkles, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

// --- Mock Data for Themes ---
const HOT_THEMES = [
  { id: "ai_coin", label: "AI 코인 (월드코인 등)", volatility: "극상", date: "오늘 감지됨" },
  { id: "meme", label: "밈코인 (PEPE, WIF)", volatility: "상", date: "어제 감지됨" },
  { id: "rwa", label: "RWA & 토큰증권", volatility: "상", date: "최근 1주일" },
];

const GROWTH_THEMES = [
  { id: "layer1", label: "Layer 1 & Layer 2" },
  { id: "defi", label: "DeFi & DEX" },
  { id: "web3", label: "Web3 & GameFi" },
  { id: "zk", label: "ZK 롤업 & 모듈러" },
];

const VALUE_THEMES = [
  { id: "pos", label: "스테이킹 (PoS) 토큰" },
  { id: "exchange", label: "거래소 토큰 (BNB, BGB)" },
  { id: "lowcap", label: "저시총(Low-cap) 잠재력 코인" },
  { id: "major", label: "메이저 코인 (BTC, ETH)" },
];

export default function StrategyPage() {
  const [selectedTechnique, setSelectedTechnique] = useState<string>("");
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTechnique = localStorage.getItem("strategy_technique");
    const savedThemes = localStorage.getItem("strategy_themes");
    if (savedTechnique) setSelectedTechnique(savedTechnique);
    if (savedThemes) {
      try {
        setSelectedThemes(JSON.parse(savedThemes));
      } catch (e) {}
    }
    setIsLoaded(true);
  }, []);

  const handleSave = () => {
    localStorage.setItem("strategy_technique", selectedTechnique);
    localStorage.setItem("strategy_themes", JSON.stringify(selectedThemes));
    alert("현재 설정이 성공적으로 저장되었습니다!");
  };

  const toggleTheme = (id: string) => {
    setSelectedThemes(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  // 시뮬레이터 수치 산출 로직 (기법과 테마에 따라 동적 계산)
  const calculateRadarData = () => {
    let risk = 50;
    let turnover = 50;
    let growth = 50;
    let div = 50;
    let defense = 50;

    // 1. 기법에 따른 기본 가중치
    if (selectedTechnique === "scalping") { risk += 40; turnover += 40; defense -= 30; div -= 30; }
    if (selectedTechnique === "day") { risk += 20; turnover += 20; defense -= 10; div -= 20; }
    if (selectedTechnique === "swing") { growth += 20; defense += 10; }
    if (selectedTechnique === "position") { risk -= 30; turnover -= 40; defense += 40; div += 30; }

    // 2. 테마에 따른 추가 가중치
    const hasHot = selectedThemes.some(t => HOT_THEMES.find(h => h.id === t));
    const hasGrowth = selectedThemes.some(t => GROWTH_THEMES.find(g => g.id === t));
    const hasValue = selectedThemes.some(t => VALUE_THEMES.find(v => v.id === t));

    if (hasHot) { risk += 20; turnover += 10; defense -= 20; }
    if (hasGrowth) { growth += 20; risk += 10; }
    if (hasValue) { defense += 20; div += 20; risk -= 10; }

    // Min Max clamp (10 ~ 100)
    const clamp = (val: number) => Math.max(10, Math.min(100, val));

    return [
      { subject: '리스크', A: clamp(risk), fullMark: 100 },
      { 매매회전율: '회전율', A: clamp(turnover), fullMark: 100 },
      { subject: '성장모멘텀', A: clamp(growth), fullMark: 100 },
      { subject: '배당수익', A: clamp(div), fullMark: 100 },
      { subject: '하방방어', A: clamp(defense), fullMark: 100 },
    ];
  };

  const radarData = calculateRadarData();
  const riskScore = radarData[0].A;
  const isExtreme = riskScore > 80;

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex items-end justify-between border-b border-slate-800/50 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Activity className="w-6 h-6 text-fuchsia-500" />
            고급 AI 투자 성향 설계
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            매매 기법과 다이내믹 발굴 테마를 조합하여 초개인화된 퀀트(Quant) 페르소나를 구성합니다.
          </p>
        </div>
        <button 
          onClick={handleSave}
          className="px-6 py-2.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold rounded-lg shadow-[0_0_15px_rgba(192,38,211,0.3)] transition-all"
        >
          현재 설정 저장 및 AI 가동
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        
        {/* Left Column: Settings */}
        <div className="lg:col-span-2 overflow-y-auto pr-2 space-y-8 pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          
          {/* SECTION 1: Trading Techniques */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-400" />
              1. 핵심 매매 기법 (Time Horizon)
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: "scalping", name: "초단타 스캘핑", desc: "수 분 내 청산. 변동성 극대화", icon: Flame, color: "text-rose-500", border: "border-rose-500/50", bg: "bg-rose-500/10" },
                { id: "day", name: "데이트레이딩", desc: "당일 청산 원칙. 오버나잇 금지", icon: Zap, color: "text-amber-500", border: "border-amber-500/50", bg: "bg-amber-500/10" },
                { id: "swing", name: "스윙 트레이딩", desc: "1일~2주 보유. 추세 파동 편승", icon: TrendingUp, color: "text-emerald-500", border: "border-emerald-500/50", bg: "bg-emerald-500/10" },
                { id: "position", name: "중장기 가치투자", desc: "수 개월 이상. 펀더멘탈 기반", icon: Anchor, color: "text-cyan-500", border: "border-cyan-500/50", bg: "bg-cyan-500/10" },
              ].map((tech) => (
                <div 
                  key={tech.id}
                  onClick={() => setSelectedTechnique(tech.id)}
                  className={cn(
                    "cursor-pointer p-5 rounded-xl border transition-all duration-300 relative overflow-hidden",
                    selectedTechnique === tech.id ? `bg-slate-900 ${tech.border} shadow-lg` : "bg-slate-950/50 border-slate-800 hover:border-slate-700"
                  )}
                >
                  {selectedTechnique === tech.id && <div className={cn("absolute inset-0 opacity-10", tech.bg)} />}
                  <tech.icon className={cn("w-6 h-6 mb-3", selectedTechnique === tech.id ? tech.color : "text-slate-600")} />
                  <h3 className={cn("font-bold", selectedTechnique === tech.id ? "text-slate-100" : "text-slate-400")}>{tech.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{tech.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 2: Dynamic Themes */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                2. 타겟 테마 및 섹터 (Sector Map)
              </h2>
              <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-md border border-slate-700">
                AI 실시간 자동 업데이트 켜짐
              </span>
            </div>

            {/* HOT Themes */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-rose-400 flex items-center gap-2">
                <Flame className="w-4 h-4" /> AI 라이브 발굴: HOT 급등 테마
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {HOT_THEMES.map(theme => {
                  const isSelected = selectedThemes.includes(theme.id);
                  return (
                    <div 
                      key={theme.id}
                      onClick={() => toggleTheme(theme.id)}
                      className={cn(
                        "cursor-pointer p-4 rounded-lg border transition-all flex justify-between items-center",
                        isSelected ? "bg-rose-500/10 border-rose-500/50" : "bg-slate-950 border-slate-800 hover:border-slate-700"
                      )}
                    >
                      <div>
                        <div className={cn("font-bold text-sm", isSelected ? "text-rose-400" : "text-slate-300")}>{theme.label}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{theme.date}</div>
                      </div>
                      <span className="text-[10px] px-2 py-1 bg-rose-500/20 text-rose-400 rounded-sm">변동성 {theme.volatility}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Growth Themes */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> 구조적 성장 & 미래 기술
              </h3>
              <div className="flex flex-wrap gap-2">
                {GROWTH_THEMES.map(theme => {
                  const isSelected = selectedThemes.includes(theme.id);
                  return (
                    <button
                      key={theme.id}
                      onClick={() => toggleTheme(theme.id)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                        isSelected ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700"
                      )}
                    >
                      {theme.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Value Themes */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-cyan-400 flex items-center gap-2">
                <Building2 className="w-4 h-4" /> 가치 & 경기 방어주
              </h3>
              <div className="flex flex-wrap gap-2">
                {VALUE_THEMES.map(theme => {
                  const isSelected = selectedThemes.includes(theme.id);
                  return (
                    <button
                      key={theme.id}
                      onClick={() => toggleTheme(theme.id)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                        isSelected ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700"
                      )}
                    >
                      {theme.label}
                    </button>
                  )
                })}
              </div>
            </div>

          </section>
        </div>

        {/* Right Column: Sticky Simulator */}
        <div className="lg:col-span-1">
          <div className="sticky top-0 space-y-4">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <Activity className="w-5 h-5 text-fuchsia-400" />
              AI 성향 배합 시뮬레이터
            </h2>
            <Card className="bg-slate-950/80 backdrop-blur-md border-slate-800 shadow-2xl overflow-hidden">
              <CardContent className="space-y-6 pt-6">
              
              {/* Radar Chart */}
              <div className="h-[280px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar 
                      name="Strategy" 
                      dataKey="A" 
                      stroke={isExtreme ? "#f43f5e" : "#e879f9"} 
                      fill={isExtreme ? "#f43f5e" : "#e879f9"} 
                      fillOpacity={0.4} 
                      isAnimationActive={true}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Analysis Result */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
                <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">최종 페르소나 분석 요약</h4>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-rose-400"><Flame className="w-3 h-3"/> 공격적 코어 (High Risk)</span>
                      <span className="text-slate-300">{Math.round(radarData[0].A)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: `${radarData[0].A}%` }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-emerald-400"><Activity className="w-3 h-3"/> 안정적 코어 (Momentum)</span>
                      <span className="text-slate-300">{Math.round(radarData[2].A)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${radarData[2].A}%` }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-cyan-400"><ShieldCheck className="w-3 h-3"/> 보수적 코어 (Value)</span>
                      <span className="text-slate-300">{Math.round(radarData[4].A)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 transition-all duration-500" style={{ width: `${radarData[4].A}%` }} />
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-400 leading-relaxed text-center">
                  {isExtreme ? (
                    <span className="text-rose-400 font-bold">⚠️ 익스트림 모드: 극도의 변동성과 리스크를 감수하며 단기 수익을 추구합니다.</span>
                  ) : (
                    <span className="text-emerald-400">✅ 밸런스드 모드: 적절한 리스크 관리와 성장을 병행하는 이상적인 조합입니다.</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        </div>

      </div>
    </div>
  );
}
