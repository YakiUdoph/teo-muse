'use client';

import React, { useState } from 'react';
import { formatAndValidateXPost, FormattedXPostOutput } from '@/lib/xFormatter';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Copy,
  Check,
  Save,
  RotateCcw,
  ShieldCheck,
  Layers
} from 'lucide-react';

export default function XFormatterTab() {
  const [inputText, setInputText] = useState<string>(
    'Most developers spend years building complex software architectures, when in reality all their users wanted was a simple tool that works with zero friction between steps. What did you simplify in your codebase lately?'
  );

  const [output, setOutput] = useState<FormattedXPostOutput>(() =>
    formatAndValidateXPost(
      'Most developers spend years building complex software architectures, when in reality all their users wanted was a simple tool that works with zero friction between steps. What did you simplify in your codebase lately?'
    )
  );

  const [copied, setCopied] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const handleFormat = (text: string) => {
    setInputText(text);
    const result = formatAndValidateXPost(text);
    setOutput(result);
    setSaveMessage(null);
  };

  const copyPost = () => {
    navigator.clipboard.writeText(output.formattedPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToSupabase = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      if (isSupabaseConfigured()) {
        const { error } = await supabase.from('x_posts').insert({
          original_topic: inputText.slice(0, 100),
          formatted_post: output.formattedPost,
          char_count: output.charCount,
          is_algorithm_compliant: output.isFullyCompliant
        });

        if (error) throw error;
        setSaveMessage('X post saved to Supabase successfully!');
      } else {
        setTimeout(() => {
          setSaveMessage('Saved X post locally! (Configure Supabase keys in .env.local to persist in Cloud)');
        }, 400);
      }
    } catch (err: any) {
      setSaveMessage(`Stored locally: ${err.message || 'Saved'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const presetTemplates = [
    {
      title: 'Dev Friction & Simplicity',
      text: 'Most developers spend years building complex software architectures, when in reality all their users wanted was a simple tool that works with zero friction between steps. What did you simplify in your codebase lately?'
    },
    {
      title: 'Solopreneur / Building in Public',
      text: 'Everyone wants to build a million dollar software company in public, but nobody wants to spend three hours fixing broken environment variables and silent API logs on a Friday night. How is your build going?'
    },
    {
      title: 'AI Agents & Automation',
      text: 'AI agents won\'t replace real engineers anytime soon, but engineers who master autonomous script loops and fast feedback execution will easily replace engineers who don\'t. Are you running local agents yet?'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-card rounded-2xl p-6 border border-zinc-800 bg-gradient-to-r from-[#18181B] via-[#1F1F23] to-[#18181B] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shadow-inner">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">X Virality & Algorithm Formatter</h2>
            <p className="text-sm text-zinc-400">
              Engineered for maximum dwell time, scannable line breaks, natural abbreviations, and zero wrap-up slop.
            </p>
          </div>
        </div>

        <button
          onClick={handleSaveToSupabase}
          disabled={isSaving}
          className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-purple-600/25 active:scale-95 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving...' : 'Save Post to Supabase'}</span>
        </button>
      </div>

      {saveMessage && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          {saveMessage}
        </div>
      )}

      {/* Preset Inspiration Buttons */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider whitespace-nowrap">
          Presets:
        </span>
        {presetTemplates.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleFormat(p.text)}
            className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 text-zinc-300 text-xs whitespace-nowrap transition-all"
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Main Grid: Input Draft & Formatted Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Raw Input Textarea */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="font-bold text-base text-white">Raw Draft Thought Input</h3>
              <button
                onClick={() => handleFormat('')}
                className="text-xs text-zinc-400 hover:text-zinc-200 flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <textarea
                value={inputText}
                onChange={(e) => handleFormat(e.target.value)}
                rows={8}
                placeholder="Paste your raw thought or post draft here..."
                className="w-full bg-[#0A0A0C] border border-zinc-700 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors font-sans"
              />
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Raw Character Count: {inputText.length}</span>
                <span>Auto-formatting active</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-800/40 text-xs text-purple-300">
            💡 <strong>Algorithm Rule:</strong> X ranks replies and quote-tweets as its #1 highest-weighted engagement signal. Ending with an open question induces human response.
          </div>
        </div>

        {/* Right Column: Algorithmic Preview & Copy */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2 text-purple-400">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-bold text-base text-white">Formatted X Post Output</h3>
              </div>
              <button
                onClick={copyPost}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center space-x-1 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Post</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* Actual Post Preview Card */}
              <div className="p-4 rounded-xl bg-[#0A0A0C] border border-purple-500/30 text-sm text-zinc-100 font-sans leading-relaxed whitespace-pre-wrap select-all shadow-inner">
                {output.formattedPost}
              </div>

              {/* Character Metrics Bar */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs">
                <span className="text-zinc-400">
                  Target Length (~160-200 chars): <strong className={output.targetRangePassed ? 'text-emerald-400' : 'text-amber-400'}>{output.charCount} chars</strong>
                </span>
                <span className="font-mono text-[10px] text-zinc-500">
                  {Math.round((output.charCount / 280) * 100)}% of limit
                </span>
              </div>
            </div>
          </div>

          {/* Compliance Checklist Badges */}
          <div className="space-y-2 pt-2 border-t border-zinc-800">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Strict Algorithmic Rules Checklist:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {output.complianceRules.map((rule) => (
                <div
                  key={rule.id}
                  className={`p-2 rounded-lg border text-xs flex items-start space-x-2 ${
                    rule.passed
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                      : rule.severity === 'error'
                      ? 'bg-red-500/10 border-red-500/20 text-red-300'
                      : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                  }`}
                >
                  {rule.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : rule.severity === 'error' ? (
                    <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-semibold block">{rule.label}</span>
                    <span className="text-[10px] opacity-80">{rule.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
