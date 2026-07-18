"use client";

import { useState } from "react";
import { User, Settings2, Bell, ShieldAlert, CreditCard, Monitor, Smartphone, Globe, Mail, MessageSquare, Power, AlertTriangle, Key } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");

  // Mock state for notifications
  const [notiSettings, setNotiSettings] = useState({
    urgentTrades: true,
    targetReturn: true,
    newTheme: true,
    dailyReport: true, // Requested by user (checked by default)
  });

  const toggleNoti = (key: keyof typeof notiSettings) => {
    setNotiSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col gap-6">
      <div className="flex items-end justify-between border-b border-slate-800/50 pb-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Settings2 className="w-6 h-6 text-indigo-400" />
            통합 환경설정
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            시스템 전반의 프로필, 알림 및 보안 옵션을 관리합니다.
          </p>
        </div>
      </div>

      <div className="flex-1 flex gap-8 min-h-0">
        {/* Left Vertical Tabs */}
        <div className="w-64 shrink-0 space-y-1">
          {[
            { id: "account", label: "계정 및 프로필", icon: User },
            { id: "general", label: "일반 설정", icon: Settings2 },
            { id: "notifications", label: "알림 제어", icon: Bell },
            { id: "security", label: "시스템 및 보안", icon: ShieldAlert },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                activeTab === tab.id
                  ? "bg-indigo-500/10 text-indigo-400"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="flex-1 overflow-y-auto pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          
          {/* TAB 1: Account */}
          {activeTab === "account" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-800 pb-4">계정 및 프로필</h2>
              
              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 p-1 shrink-0">
                    <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-slate-300" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-100">RealCoin Trader 01</h3>
                    <p className="text-slate-400">trader@realcoin.ai</p>
                    <div className="mt-3 flex gap-2">
                      <span className="px-3 py-1 bg-fuchsia-500/20 text-fuchsia-400 text-xs font-bold rounded-full border border-fuchsia-500/30">
                        GLOBAL PRO PLAN
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors border border-slate-700 shrink-0">
                    프로필 수정
                  </button>
                </div>
              </div>

              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-indigo-400" /> 구독 및 결제 정보
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-slate-200">Visa 끝자리 4242</p>
                    <p className="text-sm text-slate-500 mt-1">다음 결제일: 2026. 08. 15</p>
                  </div>
                  <button className="text-indigo-400 text-sm hover:underline font-medium">관리</button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: General */}
          {activeTab === "general" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-800 pb-4">일반 설정</h2>
              
              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 space-y-6">
                
                {/* Theme */}
                <div>
                  <h3 className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-slate-400" /> 테마 설정
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex-1 py-3 border border-indigo-500 bg-indigo-500/10 text-indigo-400 rounded-xl font-medium shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                      다크 모드
                    </button>
                    <button className="flex-1 py-3 border border-slate-700 bg-slate-950 text-slate-400 hover:bg-slate-800 rounded-xl font-medium transition-colors">
                      라이트 모드
                    </button>
                    <button className="flex-1 py-3 border border-slate-700 bg-slate-950 text-slate-400 hover:bg-slate-800 rounded-xl font-medium transition-colors">
                      시스템 설정
                    </button>
                  </div>
                </div>

                <div className="h-px bg-slate-800/50" />

                {/* Currency */}
                <div>
                  <h3 className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-400" /> 기본 통화 (Base Currency)
                  </h3>
                  <select className="w-full md:w-1/2 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option value="krw">🇰🇷 원화 (KRW)</option>
                    <option value="usd">🇺🇸 달러 (USD)</option>
                  </select>
                </div>

                <div className="h-px bg-slate-800/50" />

                {/* Language */}
                <div>
                  <h3 className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-400" /> 표시 언어
                  </h3>
                  <select className="w-full md:w-1/2 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                    <option value="ko">한국어 (Korean)</option>
                    <option value="en">English (US)</option>
                  </select>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: Notifications */}
          {activeTab === "notifications" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-800 pb-4">알림 제어</h2>
              
              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 space-y-8">
                
                {/* Channels */}
                <div>
                  <h3 className="text-base font-bold text-slate-200 mb-4">수신 채널 활성화</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border border-slate-700 bg-slate-950 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-sky-400" />
                        <span className="text-sm font-medium text-slate-300">이메일 요약</span>
                      </div>
                      <div className="w-10 h-5 bg-indigo-500 rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                      </div>
                    </div>
                    <div className="border border-slate-700 bg-slate-950 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-medium text-slate-300">푸시 알림</span>
                      </div>
                      <div className="w-10 h-5 bg-indigo-500 rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                      </div>
                    </div>
                    <div className="border border-slate-700 bg-slate-950 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-5 h-5 text-blue-400" />
                        <span className="text-sm font-medium text-slate-300">텔레그램 봇</span>
                      </div>
                      <div className="w-10 h-5 bg-slate-700 rounded-full relative cursor-pointer">
                        <div className="absolute left-1 top-1 w-3 h-3 bg-slate-400 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-800/50" />

                {/* Items */}
                <div>
                  <h3 className="text-base font-bold text-slate-200 mb-4">세부 알림 설정</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700 transition-colors">
                      <div>
                        <div className="text-sm font-bold text-slate-200">긴급 체결 알림</div>
                        <div className="text-xs text-slate-500 mt-1">시스템이 자동으로 코인을 매수하거나 매도했을 때 즉시 알림</div>
                      </div>
                      <input type="checkbox" checked={notiSettings.urgentTrades} onChange={() => toggleNoti('urgentTrades')} className="w-5 h-5 accent-indigo-500" />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700 transition-colors">
                      <div>
                        <div className="text-sm font-bold text-slate-200">목표 수익률 도달 알림</div>
                        <div className="text-xs text-slate-500 mt-1">포트폴리오 내 특정 코인이 설정한 수익/손절 구간에 도달했을 때</div>
                      </div>
                      <input type="checkbox" checked={notiSettings.targetReturn} onChange={() => toggleNoti('targetReturn')} className="w-5 h-5 accent-indigo-500" />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700 transition-colors">
                      <div>
                        <div className="text-sm font-bold text-slate-200">새로운 테마 감지</div>
                        <div className="text-xs text-slate-500 mt-1">AI가 시장에서 새로운 급등 테마를 감지했을 때 알림</div>
                      </div>
                      <input type="checkbox" checked={notiSettings.newTheme} onChange={() => toggleNoti('newTheme')} className="w-5 h-5 accent-indigo-500" />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-slate-950 border border-indigo-500/30 rounded-xl cursor-pointer hover:border-indigo-500/50 transition-colors relative overflow-hidden">
                      <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none" />
                      <div className="relative z-10">
                        <div className="text-sm font-bold text-indigo-400">일일 수익률 정산 리포트</div>
                        <div className="text-xs text-indigo-400/70 mt-1">매일 장 마감 후 당일의 총 수익률과 거래 내역을 요약하여 발송</div>
                      </div>
                      <div className="relative z-10">
                        <input type="checkbox" checked={notiSettings.dailyReport} onChange={() => toggleNoti('dailyReport')} className="w-5 h-5 accent-indigo-500" />
                      </div>
                    </label>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: Security */}
          {activeTab === "security" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-xl font-bold text-slate-100 border-b border-slate-800 pb-4">시스템 및 보안</h2>
              
              {/* Kill Switch */}
              <div className="bg-rose-950/20 border border-rose-900/50 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
                  <AlertTriangle className="w-48 h-48" />
                </div>
                <h3 className="text-lg font-bold text-rose-500 mb-2 flex items-center gap-2 relative z-10">
                  <Power className="w-5 h-5" /> 마스터 비상 정지 (Kill Switch)
                </h3>
                <p className="text-sm text-rose-400/80 mb-6 max-w-2xl relative z-10">
                  극단적인 시장 폭락이나 시스템 오류 의심 시, 모든 자동 매매 로직을 즉각 중단시키고 보유 중인 포지션을 시장가로 전량 청산(옵션)할 수 있는 최후의 수단입니다.
                </p>
                <button className="relative z-10 px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> 시스템 즉시 정지
                </button>
              </div>

              <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-300 mb-4 flex items-center gap-2">
                    <Key className="w-4 h-4 text-slate-400" /> 2단계 인증 (2FA)
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-950 border border-slate-800 p-4 rounded-xl">
                    <div>
                      <div className="font-medium text-slate-200">Google Authenticator 앱 연동</div>
                      <div className="text-xs text-slate-500 mt-1">계정 보호를 위해 스마트폰 OTP 인증을 활성화하세요.</div>
                    </div>
                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors shrink-0">
                      활성화 하기
                    </button>
                  </div>
                </div>

                <div className="h-px bg-slate-800/50" />

                <div>
                  <h3 className="text-sm font-medium text-slate-300 mb-4 flex items-center gap-2">
                    <Monitor className="w-4 h-4 text-slate-400" /> 최근 로그인 접속 이력
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-800">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="px-4 py-3 font-medium whitespace-nowrap">디바이스 / 브라우저</th>
                          <th className="px-4 py-3 font-medium whitespace-nowrap">IP 주소</th>
                          <th className="px-4 py-3 font-medium whitespace-nowrap">접속 시간</th>
                          <th className="px-4 py-3 font-medium whitespace-nowrap">상태</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50 bg-slate-900/50">
                        <tr>
                          <td className="px-4 py-3 text-slate-300 whitespace-nowrap">Windows • Chrome</td>
                          <td className="px-4 py-3 text-slate-400 font-mono text-xs whitespace-nowrap">112.168.x.x</td>
                          <td className="px-4 py-3 text-slate-400 whitespace-nowrap">현재 접속 중</td>
                          <td className="px-4 py-3 text-emerald-400 whitespace-nowrap">활성</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 text-slate-300 whitespace-nowrap">Mac OS • Safari</td>
                          <td className="px-4 py-3 text-slate-400 font-mono text-xs whitespace-nowrap">211.234.x.x</td>
                          <td className="px-4 py-3 text-slate-400 whitespace-nowrap">2026. 07. 17 14:22</td>
                          <td className="px-4 py-3 text-slate-500 whitespace-nowrap">종료됨</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
