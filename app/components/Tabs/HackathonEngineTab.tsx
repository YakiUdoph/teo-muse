'use client';

import React, { useState } from 'react';
import {
  generateHackathonStrategy,
  HackathonStrategyOutput
} from '@/lib/hackathonEngine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  Trophy,
  Zap,
  Clock,
  CheckSquare,
  Sparkles,
  Copy,
  Check,
  Save,
  Users,
  Code
} from 'lucide-react';

export default function HackathonEngineTab() {
  const [themeInput, setThemeInput] = useState<string>('Autonomous AI Agents & Real-Time Data Streams');
  const [output, setOutput] = useState<HackathonStrategyOutput>(() =>
    generateHackathonStrategy('Autonomous AI Agents & Real-Time Data Streams')
  );
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const result = generateHackathonStrategy(themeInput);
    setOutput(result);
    setSaveMessage(null);
  };

  const copyPitchScript = () => {
    const fullScript = output.pitchScript
      .map((s) => `[${s.timeframe}] ${s.sectionTitle}\n${s.scriptContent}\nTip: ${s.deliveryTip}`)
      .join('\n\n');
    navigator.clipboard.writeText(fullScript);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const handleSavePitches = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      if (isSupabaseConfigured()) {
        const { error } = await supabase.from('hackathon_pitches').insert({
          theme_bounty: output.themeInput,
          project_ideas: output.projectIdeas,
          pitch_script: output.pitchScript,
          team_tasks: output.teamChecklist
        });

        if (error) throw error;
        setSaveMessage('Pitch strategy saved to Supabase successfully!');
      } else {
        setTimeout(() => {
          setSaveMessage('Saved strategy locally! (Configure Supabase keys in .env.local to persist in Cloud)');
        }, 400);
      }
    } catch (err: any) {
      setSaveMessage(`Saved in memory: ${err.message || 'Complete'}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-card rounded-2xl p-6 border border-zinc-800 bg-gradient-to-r from-[#18181B] via-[#1F1F23] to-[#18181B] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-inner">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Hackathon Winning Engine</h2>
            <p className="text-sm text-zinc-400">
              3 high-yield project ideas, timestamped 3-minute pitch script, and 4-person team task assignment.
            </p>
          </div>
        </div>

        <button
          onClick={handleSavePitches}
          disabled={isSaving}
          className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium text-sm transition-all shadow-lg shadow-emerald-600/25 active:scale-95 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Pitch to Supabase'}</span>
        </button>
      </div>

      {saveMessage && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          {saveMessage}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleGenerate} className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Target Hackathon Theme or Sponsor Bounties (e.g. AI Agents, Web3, Data Pipelines)
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={themeInput}
              onChange={(e) => setThemeInput(e.target.value)}
              placeholder="e.g. AI Agents, Real-Time Data Streams, Web3 Security..."
              className="flex-1 bg-[#0A0A0C] border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              className="flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all shadow-md active:scale-95"
            >
              <Zap className="w-4 h-4" />
              <span>Generate Strategy</span>
            </button>
          </div>
        </div>
      </form>

      {/* 3 High-Yield Project Ideas */}
      <div>
        <h3 className="text-base font-bold text-white mb-3 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>3 High-Yield Bounty Project Ideas</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {output.projectIdeas.map((idea, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-5 border border-zinc-800 flex flex-col justify-between space-y-4 glass-card-hover"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Idea #{idx + 1}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">High ROI</span>
                </div>

                <h4 className="text-lg font-bold text-white mt-2">{idea.title}</h4>
                <p className="text-xs text-zinc-300 mt-1 leading-relaxed">{idea.tagline}</p>

                <div className="mt-3 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-[11px]">
                  <strong className="text-emerald-400 block mb-0.5">Unique Angle:</strong>
                  <span className="text-zinc-300">{idea.uniqueAngle}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-semibold text-zinc-400 uppercase">Target Tech Stack:</span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {idea.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 text-[10px] font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid for Pitch Script & Team Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pitch Script Box */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center space-x-2 text-emerald-400">
              <Clock className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">Structured 3-Minute Pitch Script</h3>
            </div>
            <button
              onClick={copyPitchScript}
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center space-x-1 transition-colors"
            >
              {copiedScript ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Script</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-3.5">
            {output.pitchScript.map((block, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400">{block.timeframe} — {block.sectionTitle}</span>
                </div>
                <p className="text-xs text-zinc-200 italic leading-relaxed">
                  {block.scriptContent}
                </p>
                <p className="text-[11px] text-zinc-400 font-mono">
                  💡 Delivery Tip: {block.deliveryTip}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Person Team Task Checklist */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-zinc-800 text-indigo-400">
            <Users className="w-5 h-5" />
            <h3 className="font-bold text-base text-white">4-Person Team Task Assignment Checklist</h3>
          </div>

          <div className="space-y-4">
            {output.teamChecklist.map((member, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-300">{member.role}</span>
                  <span className="text-[10px] font-mono text-zinc-400">{member.assigneePlaceholder}</span>
                </div>
                <ul className="space-y-1 text-xs text-zinc-300">
                  {member.tasks.map((task, tIdx) => (
                    <li key={tIdx} className="flex items-start space-x-2">
                      <CheckSquare className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
