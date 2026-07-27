'use client';

import React, { useState } from 'react';
import { NimiqCurrency } from '@/types/nimiq';
import {
  Clock,
  Landmark,
  Coins,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Calendar,
  BookOpen,
  CheckCircle,
  ExternalLink,
  Award,
  Zap
} from 'lucide-react';

interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  epoch: string;
  description: string;
  unlocked: boolean;
  costInUsdt: number;
  costInNim: number;
  category: 'Antiquity' | 'Renaissance' | 'Modern Era' | 'Digital Revolution';
}

const HISTORICAL_EVENTS: TimelineEvent[] = [
  {
    id: 'evt-1',
    year: '1754 BCE',
    title: 'Code of Hammurabi Codified',
    epoch: 'Ancient Babylonia',
    description: 'One of the earliest and most complete written legal codes, inscribed on a stone stele enforcing public legal standards.',
    unlocked: true,
    costInUsdt: 0,
    costInNim: 0,
    category: 'Antiquity',
  },
  {
    id: 'evt-2',
    year: '1440 CE',
    title: 'Gutenberg Printing Press Invention',
    epoch: 'Germanic Renaissance',
    description: 'Movable type mechanical printing revolutionized information dissemination across Europe and democratized learning.',
    unlocked: true,
    costInUsdt: 0,
    costInNim: 0,
    category: 'Renaissance',
  },
  {
    id: 'evt-3',
    year: '1971 CE',
    title: 'Nixon Shock & Fiat Currency Transition',
    epoch: 'Modern Economic Era',
    description: 'Termination of direct convertibility of the U.S. dollar to gold, ushering in modern global floating fiat currencies.',
    unlocked: false,
    costInUsdt: 5,
    costInNim: 50,
    category: 'Modern Era',
  },
  {
    id: 'evt-4',
    year: '2008 CE',
    title: 'Bitcoin Whitepaper Released',
    epoch: 'Digital Revolution',
    description: 'Satoshi Nakamoto published a peer-to-peer electronic cash system, solving double-spending via consensus proof-of-work.',
    unlocked: false,
    costInUsdt: 10,
    costInNim: 100,
    category: 'Digital Revolution',
  },
  {
    id: 'evt-5',
    year: '2024 CE',
    title: 'Nimiq Pay Mobile Micropayments Launch',
    epoch: 'Decentralized Micro-Economy',
    description: 'Seamless browser-injected native payment provider for instant zero-friction token transactions across web apps.',
    unlocked: false,
    costInUsdt: 15,
    costInNim: 150,
    category: 'Digital Revolution',
  },
];

interface VellumTimelineTabProps {
  onOpenPayment: (itemName: string, amount: number) => void;
}

export default function VellumTimelineTab({ onOpenPayment }: VellumTimelineTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [unlockedEvents, setUnlockedEvents] = useState<string[]>(['evt-1', 'evt-2']);

  const categories = ['All', 'Antiquity', 'Renaissance', 'Modern Era', 'Digital Revolution'];

  const filteredEvents = HISTORICAL_EVENTS.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      {/* Vellum Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-900 via-[#181820] to-zinc-900 border border-amber-500/30 p-6 shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
              <Landmark className="w-3.5 h-3.5" />
              <span>Vellum Historical Timeline</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Explore History & Unlock Milestones via <span className="text-amber-400">Nimiq Pay</span>
            </h2>
            <p className="text-xs text-zinc-400 max-w-2xl">
              Mobile-first historical timeline mini app integrated with Nimiq Pay. Experience smooth dual USDT and NIM payment flows to unlock rare archival insights.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => onOpenPayment('Vellum History Patron Pass', 10)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center space-x-2 transition shadow-lg shadow-amber-500/20"
            >
              <Coins className="w-4 h-4" />
              <span>Support with Nimiq Pay</span>
            </button>
          </div>
        </div>
      </div>

      {/* Epoch Filter Badges */}
      <div className="flex overflow-x-auto pb-2 space-x-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border ${
              selectedCategory === cat
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 font-semibold'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Timeline Stream */}
      <div className="relative border-l-2 border-amber-500/20 ml-4 pl-6 space-y-6">
        {filteredEvents.map((evt) => {
          const isUnlocked = unlockedEvents.includes(evt.id) || evt.unlocked;

          return (
            <div key={evt.id} className="relative group">
              {/* Timeline Bullet Node */}
              <div
                className={`absolute -left-[31px] top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  isUnlocked
                    ? 'bg-amber-500 border-amber-300 text-black shadow-md shadow-amber-500/30'
                    : 'bg-zinc-900 border-zinc-700 text-zinc-500'
                }`}
              >
                {isUnlocked ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              </div>

              {/* Event Card */}
              <div className="bg-[#121216] border border-zinc-800 hover:border-amber-500/30 rounded-xl p-5 space-y-3 transition shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                      {evt.year}
                    </span>
                    <span className="text-[11px] text-zinc-400 font-medium">({evt.epoch})</span>
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                      isUnlocked
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                    }`}
                  >
                    {isUnlocked ? 'Unlocked Archive' : 'Requires Nimiq Settlement'}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">{evt.description}</p>
                </div>

                {/* Unlock Action Footer */}
                {!isUnlocked && (
                  <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-xs">
                      <span className="text-zinc-400">Unlock price:</span>
                      <span className="font-semibold text-emerald-400">{evt.costInUsdt} USDT</span>
                      <span className="text-zinc-600">/</span>
                      <span className="font-semibold text-amber-400">{evt.costInNim} NIM</span>
                    </div>

                    <button
                      onClick={() => onOpenPayment(evt.title, evt.costInUsdt)}
                      className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs flex items-center space-x-1.5 transition shadow-sm"
                    >
                      <Coins className="w-3.5 h-3.5" />
                      <span>Unlock with Nimiq Pay</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
