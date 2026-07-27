'use client';

import React, { useState, useEffect } from 'react';
import {
  Youtube,
  Code2,
  Languages,
  Trophy,
  Sparkles,
  Bot,
  Flame,
  Database,
  Landmark,
  Coins
} from 'lucide-react';
import { isNimiqAvailable } from '@/lib/nimiqPay';

export type TabType = 'vellum' | 'youtube' | 'tech' | 'german' | 'hackathon' | 'xformatter';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  streakCount: number;
  isDatabaseConnected: boolean;
  onOpenNimiqPay?: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  streakCount,
  isDatabaseConnected,
  onOpenNimiqPay
}: NavbarProps) {
  const [hasNimiqProvider, setHasNimiqProvider] = useState<boolean>(false);

  useEffect(() => {
    setHasNimiqProvider(isNimiqAvailable());
  }, []);

  const tabs: { id: TabType; label: string; icon: React.ElementType; accent: string }[] = [
    { id: 'vellum', label: 'Vellum History', icon: Landmark, accent: 'group-hover:text-amber-400' },
    { id: 'youtube', label: 'YouTube Studio', icon: Youtube, accent: 'group-hover:text-red-400' },
    { id: 'tech', label: 'Tech Placards', icon: Code2, accent: 'group-hover:text-cyan-400' },
    { id: 'german', label: 'German B1/B2', icon: Languages, accent: 'group-hover:text-amber-400' },
    { id: 'hackathon', label: 'Hackathon Engine', icon: Trophy, accent: 'group-hover:text-emerald-400' },
    { id: 'xformatter', label: 'X Virality', icon: Sparkles, accent: 'group-hover:text-purple-400' }
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#27272A] bg-[#0A0A0C]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-zinc-200 to-amber-300 bg-clip-text text-transparent">
                  VELLUM
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Nimiq Pay
                </span>
              </div>
              <p className="text-xs text-zinc-400 hidden sm:block">
                Historical Timeline & Digital Token Micro-Transactions
              </p>
            </div>
          </div>

          {/* Center Nav Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#18181B] p-1.5 rounded-xl border border-[#27272A]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#27272A] text-white shadow-md'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#27272A]/50'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-amber-400' : 'text-zinc-400'
                    } ${tab.accent}`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Status Indicators */}
          <div className="flex items-center space-x-2.5">
            {/* Nimiq Pay Badge & Trigger Button */}
            <button
              onClick={onOpenNimiqPay}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                hasNimiqProvider
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                  : 'bg-zinc-800/80 border-zinc-700 text-amber-300 hover:bg-zinc-700'
              }`}
              title={
                hasNimiqProvider
                  ? 'Nimiq Pay SDK Injected & Active'
                  : 'Click to open Nimiq Pay modal (Standard Browser Mode)'
              }
            >
              <Coins className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">Nimiq Pay</span>
            </button>

            {/* Streak Counter */}
            <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>{streakCount} Day Streak</span>
            </div>

            {/* Supabase Status */}
            <div
              className={`hidden sm:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                isDatabaseConnected
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  : 'bg-zinc-800/80 border-zinc-700 text-zinc-400'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{isDatabaseConnected ? 'Supabase' : 'Local'}</span>
            </div>
          </div>
        </div>

        {/* Mobile Sub-Navigation Tabs */}
        <div className="md:hidden flex overflow-x-auto py-2 space-x-1 border-t border-[#27272A] no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500 text-black font-bold'
                    : 'bg-[#18181B] text-zinc-400 border border-[#27272A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
