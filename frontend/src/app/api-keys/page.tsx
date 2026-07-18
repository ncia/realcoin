"use client";

import React, { useState } from "react";
import { 
  Brain, Building2, Share2, BellRing, 
  Eye, EyeOff, CheckCircle2, XCircle, 
  Key, Link2, Sparkles, Activity, Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data for APIs
const API_CATEGORIES = [
  { id: "ai", label: "AI 핵심 엔진", icon: Brain, description: "퀀트 분석 및 매매 로직 생성" },
  { id: "broker", label: "거래소 연동", icon: Building2, description: "주문 및 호가 실시간 수집" },
  { id: "sns", label: "검색 & SNS", icon: Share2, description: "감성 분석 및 테마 크롤링" },
  { id: "webhook", label: "알림 및 웹훅", icon: BellRing, description: "체결 알림 및 에러 리포트" },
];

export default function ApiKeysPage() {
  const [activeTab, setActiveTab] = useState("ai");
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});

  const toggleVisibility = (keyId: string) => {
    setVisibleKeys(prev => ({ ...prev, [keyId]: !prev[keyId] }));
  };

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex items-end justify-between border-b border-slate-800/50 pb-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 flex items-center gap-3 tracking-tight">
            <Link2 className="w-8 h-8 text-cyan-400" />
            API 통합 관리
          </h1>
          <p className="text-sm text-slate-400 mt-2 ml-1">
            Realcoin 시스템 가동에 필요한 모든 외부 API 키와 연동 상태를 중앙 관리합니다.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-emerald-400 font-medium px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
          <CheckCircle2 className="w-4 h-4" /> 실시간 연결 검증 활성화됨
        </div>
      </div>

      <div className="flex-1 flex gap-8 min-h-0">
        
        {/* Left Sidebar (Vertical Tabs) */}
        <div className="w-72 shrink-0 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-4 flex flex-col gap-2">
            {API_CATEGORIES.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex flex-col gap-1 px-4 py-3 rounded-xl transition-all text-left border",
                    isActive 
                      ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.15)]" 
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border-transparent"
                  )}
                >
                  <div className="flex items-center gap-3 font-semibold">
                    <Icon className={cn("w-5 h-5", isActive ? "text-cyan-400" : "text-slate-500")} />
                    {tab.label}
                  </div>
                  <span className={cn("text-xs ml-8", isActive ? "text-cyan-400/70" : "text-slate-500")}>
                    {tab.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 overflow-y-auto pr-2 pb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="bg-slate-900/50 backdrop-blur-2xl border border-slate-800 rounded-2xl p-8 min-h-full">
            
            {/* 1. AI 핵심 엔진 */}
            {activeTab === "ai" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
                  <Brain className="w-6 h-6 text-cyan-400" /> AI 핵심 엔진 연동
                </h2>
                
                <div className="space-y-6">
                  {/* Google Gemini */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-fuchsia-400" /> Google Gemini API (권장)
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">200만 토큰 컨텍스트 지원. 거대 재무제표 및 차트 이미지 분석 퀀트 특화.</p>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Connected
                      </span>
                    </div>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type={visibleKeys['gemini'] ? 'text' : 'password'}
                        defaultValue="AIzaSyA8x9..._abc123"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all" 
                      />
                      <button 
                        onClick={() => toggleVisibility('gemini')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {visibleKeys['gemini'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* OpenAI */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                          <Activity className="w-5 h-5 text-green-400" /> OpenAI (GPT-4o)
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">일반적인 로직 추론 및 트레이딩 코드 작성용 메인 엔진.</p>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-full border border-slate-700">
                        <XCircle className="w-3.5 h-3.5" /> Disconnected
                      </span>
                    </div>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type={visibleKeys['openai'] ? 'text' : 'password'}
                        placeholder="sk-proj-..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all" 
                      />
                      <button 
                        onClick={() => toggleVisibility('openai')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {visibleKeys['openai'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  
                  {/* Perplexity */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                          <Brain className="w-5 h-5 text-indigo-400" /> Perplexity API
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">실시간 웹 검색을 통한 최신 시장 테마 및 팩트 체크 목적.</p>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-full border border-slate-700">
                        <XCircle className="w-3.5 h-3.5" /> Disconnected
                      </span>
                    </div>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type={visibleKeys['perplexity'] ? 'text' : 'password'}
                        placeholder="pplx-..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all" 
                      />
                      <button 
                        onClick={() => toggleVisibility('perplexity')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {visibleKeys['perplexity'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* FRED */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                          <Activity className="w-5 h-5 text-cyan-400" /> FRED (연방준비은행) API
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">기준금리, CPI 등 글로벌 매크로 경제 지표 과거 데이터 및 실시간 수집.</p>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-full border border-slate-700">
                        <XCircle className="w-3.5 h-3.5" /> Disconnected
                      </span>
                    </div>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input 
                        type={visibleKeys['fred'] ? 'text' : 'password'}
                        placeholder="FRED API Key"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all" 
                      />
                      <button 
                        onClick={() => toggleVisibility('fred')}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {visibleKeys['fred'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 2. 거래소 연동 */}
            {activeTab === "broker" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-cyan-400" /> 거래소 계좌 및 API 연동
                </h2>
                
                <div className="space-y-6">
                  {/* Upbit REST API */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-slate-100">업비트(Upbit) Open API (한국 현물 마켓)</h3>
                          <span className="px-2 py-0.5 text-[10px] bg-rose-500/20 text-rose-400 rounded border border-rose-500/30 font-bold uppercase">
                            실전 투자 모드
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">국내 암호화폐(업비트) 실시간 시세, 차트 데이터 수집 및 매수/매도 주문 (REST/WebSocket 방식).</p>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Connected
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="relative">
                        <input 
                          type={visibleKeys['upbit_appkey'] ? 'text' : 'password'}
                          defaultValue="UPBIT*****************"
                          placeholder="Access Key"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50" 
                        />
                        <button onClick={() => toggleVisibility('upbit_appkey')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['upbit_appkey'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <div className="relative">
                        <input 
                          type={visibleKeys['upbit_secret'] ? 'text' : 'password'}
                          defaultValue="UPBIT_SECRET****************************************"
                          placeholder="Secret Key"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50" 
                        />
                        <button onClick={() => toggleVisibility('upbit_secret')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['upbit_secret'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <div className="flex justify-end pt-2">
                         <button className="text-sm text-slate-300 hover:text-white px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700">
                           연결 테스트
                         </button>
                      </div>
                    </div>
                  </div>

                  {/* Binance Futures API */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-bold text-slate-100">바이낸스(Binance) 선물 API</h3>
                          <span className="px-2 py-0.5 text-[10px] bg-purple-500/20 text-purple-400 rounded border border-purple-500/30 font-bold uppercase">
                            숏 포지션(공매도) 전용
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">하락장 및 변동성 장세 방어(Hedging)를 위한 글로벌 선물 마켓(USDⓈ-M Futures) 주문.</p>
                      </div>
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-full border border-slate-700">
                        <XCircle className="w-3.5 h-3.5" /> Disconnected
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="relative">
                        <input 
                          type={visibleKeys['binance_api'] ? 'text' : 'password'}
                          placeholder="Binance API Key"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50" 
                        />
                        <button onClick={() => toggleVisibility('binance_api')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['binance_api'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <div className="relative">
                        <input 
                          type={visibleKeys['binance_secret'] ? 'text' : 'password'}
                          placeholder="Binance Secret Key"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50" 
                        />
                        <button onClick={() => toggleVisibility('binance_secret')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['binance_secret'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <div className="flex justify-end pt-2">
                         <button className="text-sm text-slate-300 hover:text-white px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700">
                           연결 테스트
                         </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. 검색 & SNS */}
            {activeTab === "sns" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
                  <Share2 className="w-6 h-6 text-cyan-400" /> 검색 & SNS 소스
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* X (Twitter) */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
                    <h3 className="font-bold text-slate-100 mb-1">X (Twitter) Developer API</h3>
                    <p className="text-xs text-slate-400 mb-4 h-8">특정 코인 키워드의 실시간 트윗 볼륨 및 감성 분석을 위한 파이어호스.</p>
                    <div className="relative mb-3">
                      <input type={visibleKeys['twitter'] ? 'text' : 'password'} placeholder="Bearer Token" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                      <button onClick={() => toggleVisibility('twitter')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                        {visibleKeys['twitter'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <button className="w-full bg-slate-800 hover:bg-slate-700 text-sm py-2 rounded-lg text-slate-300 transition-colors">연결</button>
                  </div>

                  {/* Naver */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
                    <h3 className="font-bold text-slate-100 mb-1">Naver Search API</h3>
                    <p className="text-xs text-slate-400 mb-4 h-8">네이버 뉴스, 블로그, 카페의 실시간 코인 검색어 트렌드 스크래핑.</p>
                    <div className="flex gap-2 mb-3">
                      <div className="flex-1 relative">
                        <input type={visibleKeys['naver_client_id'] ? 'text' : 'password'} placeholder="Client ID" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                        <button onClick={() => toggleVisibility('naver_client_id')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['naver_client_id'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <div className="flex-1 relative">
                        <input type={visibleKeys['naver_client_secret'] ? 'text' : 'password'} placeholder="Client Secret" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                        <button onClick={() => toggleVisibility('naver_client_secret')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['naver_client_secret'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <button className="w-full bg-slate-800 hover:bg-slate-700 text-sm py-2 rounded-lg text-slate-300 transition-colors">연결</button>
                  </div>

                  {/* YouTube */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
                    <h3 className="font-bold text-slate-100 mb-1">YouTube Data API v3</h3>
                    <p className="text-xs text-slate-400 mb-4 h-8">코인/크립토 관련 유튜브 채널 영상, 댓글 감성 분석 및 트렌드 파악.</p>
                    <div className="relative mb-3">
                      <input type={visibleKeys['youtube'] ? 'text' : 'password'} placeholder="API Key" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                      <button onClick={() => toggleVisibility('youtube')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                        {visibleKeys['youtube'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <button className="w-full bg-slate-800 hover:bg-slate-700 text-sm py-2 rounded-lg text-slate-300 transition-colors">연결</button>
                  </div>

                  {/* Bing News Search */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
                    <h3 className="font-bold text-slate-100 mb-1">Bing News Search API</h3>
                    <p className="text-xs text-slate-400 mb-4 h-8">전 세계 수천 개 언론사의 글로벌 암호화폐 및 코인 뉴스 실시간 수집.</p>
                    <div className="relative mb-3">
                      <input type={visibleKeys['bing'] ? 'text' : 'password'} placeholder="API Key" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                      <button onClick={() => toggleVisibility('bing')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                        {visibleKeys['bing'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <button className="w-full bg-slate-800 hover:bg-slate-700 text-sm py-2 rounded-lg text-slate-300 transition-colors">연결</button>
                  </div>

                  {/* NewsAPI */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5">
                    <h3 className="font-bold text-slate-100 mb-1">NewsAPI (newsapi.org)</h3>
                    <p className="text-xs text-slate-400 mb-4 h-8">특정 매크로 키워드(금리, 반도체 등)가 포함된 전 세계 기사 크롤링.</p>
                    <div className="relative mb-3">
                      <input type={visibleKeys['newsapi'] ? 'text' : 'password'} placeholder="API Key" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                      <button onClick={() => toggleVisibility('newsapi')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                        {visibleKeys['newsapi'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <button className="w-full bg-slate-800 hover:bg-slate-700 text-sm py-2 rounded-lg text-slate-300 transition-colors">연결</button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. 알림 및 웹훅 */}
            {activeTab === "webhook" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-3">
                  <BellRing className="w-6 h-6 text-cyan-400" /> 알림 및 웹훅 채널
                </h2>

                <div className="space-y-6">
                  {/* Telegram */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100">Telegram Bot API</h3>
                        <p className="text-xs text-slate-400 mt-1">긴급 체결 알림 및 일일 수익률 정산 봇 메시지 전송.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                      </label>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1 relative">
                        <input type={visibleKeys['telegram'] ? 'text' : 'password'} defaultValue="123456789:ABCdefGHIjklmNOPQrsTUVwxyZ" placeholder="Bot Token" className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-10 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                        <button onClick={() => toggleVisibility('telegram')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['telegram'] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      <input type="text" defaultValue="876543210" placeholder="Chat ID" className="w-40 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                      <button className="bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 px-4 rounded-xl text-sm font-bold border border-cyan-500/30 transition-colors shrink-0">
                        테스트 전송
                      </button>
                    </div>
                  </div>

                  {/* Slack */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100">Slack Webhook URL</h3>
                        <p className="text-xs text-slate-400 mt-1">개발팀 및 운영팀 에러 로그 실시간 모니터링 채널 전송.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                      </label>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1 relative">
                        <input type={visibleKeys['slack'] ? 'text' : 'password'} placeholder="https://hooks.slack.com/services/..." className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-10 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50" />
                        <button onClick={() => toggleVisibility('slack')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                          {visibleKeys['slack'] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <button className="bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700 px-4 rounded-xl text-sm font-bold border border-slate-700 transition-colors shrink-0" disabled>
                        테스트 전송
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
