'use client';

import React, { useState, useEffect } from 'react';
import Navbar, { TabType } from './components/Navbar';
import YouTubeStudioTab from './components/Tabs/YouTubeStudioTab';
import TechCloudTab from './components/Tabs/TechCloudTab';
import GermanVocabTab from './components/Tabs/GermanVocabTab';
import HackathonEngineTab from './components/Tabs/HackathonEngineTab';
import XFormatterTab from './components/Tabs/XFormatterTab';
import { isSupabaseConfigured } from '@/lib/supabase';
import { Bot, Terminal, ExternalLink } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('youtube');
  const [streakCount, setStreakCount] = useState<number>(3);
  const [dbConnected, setDbConnected] = useState<boolean>(false);

  useEffect(() => {
    setDbConnected(isSupabaseConfigured());
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F5] flex flex-col justify-between">
      <div>
        {/* Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          streakCount={streakCount}
          isDatabaseConnected={dbConnected}
        />

        {/* Main Workspace Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'youtube' && <YouTubeStudioTab />}
          {activeTab === 'tech' && (
            <TechCloudTab streakCount={streakCount} setStreakCount={setStreakCount} />
          )}
          {activeTab === 'german' && (
            <GermanVocabTab streakCount={streakCount} setStreakCount={setStreakCount} />
          )}
          {activeTab === 'hackathon' && <HackathonEngineTab />}
          {activeTab === 'xformatter' && <XFormatterTab />}
        </main>
      </div>

      {/* Footer & Telegram Bot Integration Guide */}
      <footer className="border-t border-[#27272A] bg-[#0A0A0C]/90 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <span>
              <strong>Command Agent Platform</strong> — Next.js 15 Web Dashboard & Async Telegram Bot
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 font-mono text-[11px] bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 text-zinc-300">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>python scripts/bot.py</span>
            </div>

            <a
              href="file:///c:/Users/PC/Desktop/TeoMuse/schema.sql"
              className="text-indigo-400 hover:underline flex items-center space-x-1"
            >
              <span>schema.sql</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
