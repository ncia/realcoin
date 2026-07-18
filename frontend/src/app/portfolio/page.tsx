"use client";

import { Wallet, TrendingUp, TrendingDown, Target, Shield, Activity, PieChart as PieChartIcon, BrainCircuit, AlertCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { cn } from "@/lib/utils";

// Mock Data
const PERFORMANCE_DATA = [
  { date: "Jan", ai: 100, btc: 100 },
  { date: "Feb", ai: 115, btc: 108 },
  { date: "Mar", ai: 132, btc: 115 },
  { date: "Apr", ai: 130, btc: 111 },
  { date: "May", ai: 155, btc: 126 },
  { date: "Jun", ai: 182, btc: 130 },
  { date: "Jul", ai: 215, btc: 142 },
];

const SECTOR_DATA = [
  { name: "Layer 1", value: 45, color: "#e879f9" }, // fuchsia-400
  { name: "Meme", value: 25, color: "#38bdf8" }, // sky-400
  { name: "DeFi", value: 15, color: "#34d399" }, // emerald-400
  { name: "Cash(KRW)", value: 15, color: "#94a3b8" }, // slate-400
];

const HOLDINGS = [
  { symbol: "KRW-BTC", name: "Bitcoin", weight: "35%", avgPrice: "₩85,000,000", currentPrice: "₩92,450,000", pnl: "+8.76%", aiReason: "🔥 기관 자금 유입 및 ETF 모멘텀", status: "HOLD" },
  { symbol: "KRW-ETH", name: "Ethereum", weight: "20%", avgPrice: "₩4,102,000", currentPrice: "₩4,421,000", pnl: "+7.77%", aiReason: "📈 현물 ETF 승인 및 디플레이션 유지", status: "HOLD" },
  { symbol: "KRW-SOL", name: "Solana", weight: "15%", avgPrice: "₩150,000", currentPrice: "₩180,300", pnl: "+20.20%", aiReason: "🧬 네트워크 활성도 및 밈코인 볼륨 급증", status: "HOLD" },
  { symbol: "KRW-LINK", name: "Chainlink", weight: "10%", avgPrice: "₩22,000", currentPrice: "₩21,520", pnl: "-2.18%", aiReason: "🛡️ RWA 테마 헷지 (방어용 알트)", status: "ACCUMULATE" },
  { symbol: "KRW-DOGE", name: "Dogecoin", weight: "5%", avgPrice: "₩230.0", currentPrice: "₩210.3", pnl: "-8.56%", aiReason: "⚠️ 트위터 모멘텀 소멸 (손절가 근접)", status: "WARNING" },
];

export default function PortfolioPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      
      {/* 1. Header & Asset Overview Hero */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 relative overflow-hidden shrink-0">
        <div className="absolute right-0 top-0 w-96 h-96 bg-fuchsia-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div>
            <h1 className="text-slate-400 flex items-center gap-2 mb-2 font-medium">
              <Wallet className="w-5 h-5 text-indigo-400" /> Total Asset Value
            </h1>
            <div className="text-5xl font-bold text-slate-100 font-mono tracking-tight">
              ₩2,450,120,000
            </div>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-bold">
                <TrendingUp className="w-4 h-4" /> +₩45,200,000 (1.88%) Today
              </div>
              <div className="text-sm text-slate-500 font-medium">
                Cash: 15% | Equity: 85%
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 min-w-[160px]">
              <div className="text-sm text-slate-400 mb-1">All-Time PnL</div>
              <div className="text-xl font-bold text-emerald-400">+45.2%</div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 min-w-[160px]">
              <div className="text-sm text-slate-400 mb-1">AI Conviction</div>
              <div className="text-xl font-bold text-fuchsia-400 flex items-center gap-2">
                High <Activity className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 shrink-0">
        {/* 2. Performance Chart */}
        <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-5 h-5 text-fuchsia-400" /> AI vs Bitcoin(BTC) Performance
            </h2>
            <div className="flex gap-2">
              {['1W', '1M', '3M', 'YTD', 'ALL'].map(t => (
                <button key={t} className={cn("px-3 py-1 text-xs font-bold rounded-lg transition-colors", t === 'YTD' ? "bg-slate-800 text-slate-200" : "text-slate-500 hover:text-slate-300")}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERFORMANCE_DATA} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e879f9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#e879f9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.75rem' }}
                  itemStyle={{ fontSize: '14px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="ai" name="AI Quant" stroke="#e879f9" strokeWidth={3} fillOpacity={1} fill="url(#colorAi)" />
                <Line type="monotone" dataKey="btc" name="Bitcoin(BTC)" stroke="#64748b" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Asset Allocation & Risk Metrics */}
        <div className="space-y-6">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
              <PieChartIcon className="w-5 h-5 text-indigo-400" /> Sector Exposure
            </h2>
            <div className="h-[180px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={SECTOR_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={5} dataKey="value" stroke="none">
                    {SECTOR_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
                <span className="text-2xl font-bold text-slate-100">85%</span>
                <span className="text-xs text-slate-500">Invested</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {SECTOR_DATA.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-slate-300">{s.name}</span>
                  <span className="text-slate-500 ml-auto">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Metrics */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-emerald-400" /> Quant Risk Metrics
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Max Drawdown (MDD)</span>
                <span className="text-sm font-bold text-rose-400">-4.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Sharpe Ratio</span>
                <span className="text-sm font-bold text-emerald-400">2.85</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Win Rate</span>
                <span className="text-sm font-bold text-indigo-400">68.5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Active Positions List */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shrink-0">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Target className="w-5 h-5 text-cyan-400" /> Active Positions
          </h2>
          <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View All</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pl-2 font-medium">Asset</th>
                <th className="pb-3 font-medium">Weight</th>
                <th className="pb-3 font-medium">Avg Price</th>
                <th className="pb-3 font-medium">Current</th>
                <th className="pb-3 font-medium">Unrealized PnL</th>
                <th className="pb-3 font-medium">AI Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {HOLDINGS.map((h, i) => (
                <tr key={i} className="hover:bg-slate-800/20 transition-colors group">
                  <td className="py-4 pl-2">
                    <div className="font-bold text-slate-200">{h.symbol}</div>
                    <div className="text-xs text-slate-500">{h.name}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-sm font-medium text-slate-300">{h.weight}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-sm font-mono text-slate-400">{h.avgPrice}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-sm font-mono text-slate-200">{h.currentPrice}</div>
                  </td>
                  <td className="py-4">
                    <div className={cn(
                      "text-sm font-bold font-mono px-2.5 py-1 rounded-md inline-block",
                      h.pnl.startsWith('+') ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                    )}>
                      {h.pnl}
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      {h.status === "WARNING" && <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />}
                      {h.status === "HOLD" && <BrainCircuit className="w-4 h-4 text-fuchsia-400 shrink-0" />}
                      {h.status === "ACCUMULATE" && <TrendingUp className="w-4 h-4 text-indigo-400 shrink-0" />}
                      <span className="text-xs text-slate-300">{h.aiReason}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
