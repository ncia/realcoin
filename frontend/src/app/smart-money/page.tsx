"use client";

import { Banknote, Eye, Activity, TrendingUp, TrendingDown, Crosshair, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const OPTIONS_ACTIVITY = [
  { id: 1, symbol: "BTC", type: "INFLOW", strike: "Binance", expiry: "Whale Wallet", premium: "$52.1M", volumeRatio: "580%", action: "DUMP ALERT", time: "10:24:12" },
  { id: 2, symbol: "ETH", type: "OUTFLOW", strike: "Upbit", expiry: "Cold Wallet", premium: "$28.5M", volumeRatio: "420%", action: "ACCUMULATE", time: "10:15:45" },
  { id: 3, symbol: "SOL", type: "INFLOW", strike: "Coinbase", expiry: "Unknown", premium: "$15.2M", volumeRatio: "210%", action: "DUMP ALERT", time: "09:58:30" },
  { id: 4, symbol: "DOGE", type: "OUTFLOW", strike: "Binance", expiry: "Whale", premium: "$3.1M", volumeRatio: "310%", action: "PUMP ALERT", time: "09:42:11" },
];

const DARK_POOL_PRINTS = [
  { id: 1, symbol: "PEPE", size: "1.2T", price: "$0.00001", total: "$12.5M", condition: "Uniswap V3", time: "10:30:00" },
  { id: 2, symbol: "WIF", size: "500K", price: "$2.50", total: "$1.2M", condition: "Raydium", time: "10:28:15" },
  { id: 3, symbol: "LINK", size: "250K", price: "$15.20", total: "$3.8M", condition: "1inch", time: "10:22:40" },
  { id: 4, symbol: "SHIB", size: "800B", price: "$0.00002", total: "$16.0M", condition: "SushiSwap", time: "10:11:05" },
];

export default function SmartMoneyPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6 overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800/50 pb-4 shrink-0 gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
              <Banknote className="w-6 h-6 text-fuchsia-400" />
              고래 지갑 추적 (Whale Alerts)
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              거래소 대규모 입출금(Inflow/Outflow)과 온체인 스왑 데이터를 분석하여 스마트머니의 향방을 읽어냅니다.
            </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] space-y-6">
        
        {/* Top Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-fuchsia-950/20 border border-fuchsia-500/30 rounded-2xl p-6 relative overflow-hidden shadow-[0_0_20px_rgba(217,70,239,0.05)]">
            <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
              <Crosshair className="w-32 h-32" />
            </div>
            <h3 className="text-sm font-bold text-fuchsia-400 mb-1 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> 거래소 대규모 입금 감지 (Dumping Risk)
            </h3>
            <div className="text-2xl font-bold text-slate-100 mt-2">BTC</div>
            <div className="text-sm text-slate-400 mt-1">거래소 Inflow 평소 대비 <span className="text-fuchsia-400 font-bold">580%</span> 폭증</div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex flex-col justify-center">
             <h3 className="text-sm font-bold text-slate-400 mb-2">오늘의 고래 지갑 이동 총액</h3>
             <div className="text-3xl font-bold text-emerald-400 font-mono">$2.4B</div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex flex-col justify-center">
             <h3 className="text-sm font-bold text-slate-400 mb-2">시장 롱/숏 비율 (Long/Short Ratio)</h3>
             <div className="text-3xl font-bold text-indigo-400 font-mono">0.72 <span className="text-sm text-slate-500 ml-2">Heavy Short</span></div>
          </div>
        </div>

        {/* Tables Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          
          {/* Options Activity */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
              <h2 className="font-bold text-slate-100 flex items-center gap-2">
                <Activity className="w-4 h-4 text-rose-400" /> 대규모 거래소 입출금 (Whale Transfers)
              </h2>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-950/80 text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Time</th>
                    <th className="px-4 py-3 font-medium">Coin</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Destination</th>
                    <th className="px-4 py-3 font-medium">Amount ($)</th>
                    <th className="px-4 py-3 font-medium">Vol Ratio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {OPTIONS_ACTIVITY.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-3 text-slate-500 font-mono text-xs">{row.time}</td>
                      <td className="px-4 py-3 font-bold text-slate-200">{row.symbol}</td>
                      <td className="px-4 py-3">
                        <span className={cn(
                          "px-2 py-1 text-xs font-bold rounded flex items-center gap-1 w-fit",
                          row.type === "OUTFLOW" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                        )}>
                          {row.type === "OUTFLOW" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {row.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-300 font-mono">{row.strike}</td>
                      <td className="px-4 py-3 font-mono font-bold text-indigo-400">{row.premium}</td>
                      <td className="px-4 py-3 text-fuchsia-400 font-bold">{row.volumeRatio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dark Pool Prints */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
              <h2 className="font-bold text-slate-100 flex items-center gap-2">
                <Eye className="w-4 h-4 text-sky-400" /> 온체인 대규모 스왑 (DEX Swaps)
              </h2>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-950/80 text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Time</th>
                    <th className="px-4 py-3 font-medium">Ticker</th>
                    <th className="px-4 py-3 font-medium">Size</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Total Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {DARK_POOL_PRINTS.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-3 text-slate-500 font-mono text-xs">{row.time}</td>
                      <td className="px-4 py-3 font-bold text-slate-200">{row.symbol}</td>
                      <td className="px-4 py-3 font-mono text-slate-300">{row.size}</td>
                      <td className="px-4 py-3 font-mono text-slate-300">{row.price}</td>
                      <td className="px-4 py-3 font-mono font-bold text-emerald-400">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
