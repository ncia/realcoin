"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, LayoutDashboard, Settings, History, Layers, Cpu, ArrowRightLeft, Rss, Target, Banknote, Radar, Siren, Brain, Bitcoin, Key } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "대시보드", icon: LayoutDashboard },
  { href: "/events", label: "온체인 이벤트", icon: Rss },
  { href: "/smart-money", label: "고래 감지", icon: Banknote },
  { href: "/orderbook-detect", label: "호가 감지", icon: Radar },
  { href: "/anomaly-trading", label: "펌프 감지", icon: Siren },
  { href: "/portfolio", label: "코인 지갑", icon: Layers },
  { href: "/self-learning", label: "모델 학습", icon: Brain },
  { href: "/strategy", label: "매매 설정", icon: Target },
  { href: "/trades", label: "체결 내역", icon: ArrowRightLeft },
  { href: "/api-keys", label: "API 관리", icon: Cpu },
  { href: "/settings", label: "환경설정", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800/50 flex flex-col z-20 shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-slate-800/50 shrink-0">
        <Bitcoin className="w-6 h-6 text-amber-500 mr-2" />
        <span className="font-bold text-lg tracking-tight text-slate-100">REALCOIN</span>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 overflow-hidden",
                isActive 
                  ? "bg-indigo-500/10 text-indigo-400 font-medium" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              )}
            >
              {/* Active Indicator (Adplus style) */}
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
              )}
              <Icon className={cn("w-4 h-4 transition-transform", isActive ? "scale-110" : "group-hover:scale-110")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
