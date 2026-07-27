'use client';

import React, { useState, useEffect } from 'react';
import Navbar, { TabType } from './components/Navbar';
import VellumTimelineTab from './components/Tabs/VellumTimelineTab';
import YouTubeStudioTab from './components/Tabs/YouTubeStudioTab';
import TechCloudTab from './components/Tabs/TechCloudTab';
import GermanVocabTab from './components/Tabs/GermanVocabTab';
import HackathonEngineTab from './components/Tabs/HackathonEngineTab';
import XFormatterTab from './components/Tabs/XFormatterTab';
import NimiqPayModal from './components/NimiqPayModal';
import { isSupabaseConfigured } from '@/lib/supabase';
import { Landmark, Terminal, ExternalLink, Coins } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('vellum');
  const [streakCount, setStreakCount] = useState<number>(3);
  const [dbConnected, setDbConnected] = useState<boolean>(false);

  // Nimiq Pay Modal State
  const [isNimiqModalOpen, setIsNimiqModalOpen] = useState<boolean>(false);
  const [payItemName, setPayItemName] = useState<string>('Historical Milestone Access');
  const [payAmount, setPayAmount] = useState<number>(5);

  useEffect(() => {
    setDbConnected(isSupabaseConfigured());
  }, []);

  const handleOpenPaymentModal = (itemName: string = 'Vellum Historical Milestone', amount: number = 5) => {
    setPayItemName(itemName);
    setPayAmount(amount);
    setIsNimiqModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F5] flex flex-col justify-between">
      <div>
        {/* Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          streakCount={streakCount}
          isDatabaseConnected={dbConnected}
          onOpenNimiqPay={() => handleOpenPaymentModal('Nimiq Ecosystem Supporter Pass', 10)}
        />

        {/* Main Workspace Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'vellum' && (
            <VellumTimelineTab onOpenPayment={handleOpenPaymentModal} />
          )}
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

      {/* Nimiq Pay Modal Component */}
      <NimiqPayModal
        isOpen={isNimiqModalOpen}
        onClose={() => setIsNimiqModalOpen(false)}
        defaultItemName={payItemName}
        defaultAmount={payAmount}
      />

      {/* Footer */}
      <footer className="border-t border-[#27272A] bg-[#0A0A0C]/90 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Landmark className="w-3.5 h-3.5" />
            </div>
            <span>
              <strong>Vellum Mini App</strong> — Historical Timeline & Nimiq Pay Token Integration
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleOpenPaymentModal('Vellum Developer Patron', 5)}
              className="flex items-center space-x-1.5 font-mono text-[11px] bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-3 py-1.5 rounded-lg text-amber-400 transition"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Nimiq Pay SDK Active</span>
            </button>

            <a
              href="file:///c:/Users/PC/Desktop/TeoMuse/README.md"
              className="text-amber-400 hover:underline flex items-center space-x-1"
            >
              <span>README.md</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

