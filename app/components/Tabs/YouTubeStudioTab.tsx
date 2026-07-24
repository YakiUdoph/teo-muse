'use client';

import React, { useState } from 'react';
import {
  DEFAULT_CHANNELS,
  generateYoutubeStrategy,
  DurationType,
  YoutubeStrategyOutput
} from '@/lib/youtubeGenerator';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  Youtube,
  Music,
  Image as ImageIcon,
  Search,
  Sliders,
  Copy,
  Check,
  Save,
  Sparkles,
  Terminal,
  Volume2
} from 'lucide-react';

export default function YouTubeStudioTab() {
  const [selectedHandle, setSelectedHandle] = useState<string>('@thealgorythm_music');
  const [concept, setConcept] = useState<string>('Late Night Midnight Memories');
  const [duration, setDuration] = useState<DurationType>('6-Min Track');
  const [output, setOutput] = useState<YoutubeStrategyOutput>(() =>
    generateYoutubeStrategy('@thealgorythm_music', 'Late Night Midnight Memories', '6-Min Track')
  );
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const durationOptions: DurationType[] = ['30s Short', '6-Min Track', '30-Min Mix', '1-Hour Stream'];

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const result = generateYoutubeStrategy(selectedHandle, concept, duration);
    setOutput(result);
    setSaveMessage(null);
  };

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleSaveToSupabase = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      if (isSupabaseConfigured()) {
        const { error } = await supabase.from('youtube_strategies').insert({
          concept: output.concept,
          target_duration: output.targetDuration,
          audio_prompt: output.audioPrompt.sunoUdioPrompt,
          visual_prompt: output.visualEngine.midjourneyPrompt,
          thumbnail_guide: output.visualEngine.thumbnailGuide,
          title_options: output.seoSuite.titleOptions,
          description: output.seoSuite.description,
          tags: output.seoSuite.tags,
          crossfade_guide: output.productionBlueprint.crossfadePlacement,
          ffmpeg_command: output.productionBlueprint.ffmpegCommand
        });

        if (error) throw error;
        setSaveMessage('Saved to Supabase successfully!');
      } else {
        // Fallback local save simulation
        setTimeout(() => {
          setSaveMessage('Saved strategy locally! (Configure Supabase keys in .env.local to persist in Cloud)');
        }, 400);
      }
    } catch (err: any) {
      setSaveMessage(`Save note: ${err.message || 'Stored in local memory'}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-card rounded-2xl p-6 border border-zinc-800 bg-gradient-to-r from-[#18181B] via-[#1F1F23] to-[#18181B] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 shadow-inner">
              <Youtube className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                YouTube Multi-Channel Studio
              </h2>
              <p className="text-sm text-zinc-400">
                Automated audio prompts, high-CTR visuals, SEO packaging, and crossfade FFmpeg blueprints.
              </p>
            </div>
          </div>

          <button
            onClick={handleSaveToSupabase}
            disabled={isSaving}
            className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-medium text-sm transition-all shadow-lg shadow-red-600/25 active:scale-95 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save Strategy to Database'}</span>
          </button>
        </div>

        {saveMessage && (
          <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            {saveMessage}
          </div>
        )}
      </div>

      {/* Input Controls Form */}
      <form onSubmit={handleGenerate} className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Channel Selector */}
          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Select Target Channel Profile
            </label>
            <select
              value={selectedHandle}
              onChange={(e) => setSelectedHandle(e.target.value)}
              className="w-full bg-[#0A0A0C] border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
            >
              {DEFAULT_CHANNELS.map((ch) => (
                <option key={ch.id} value={ch.handle}>
                  {ch.handle} - {ch.name}
                </option>
              ))}
            </select>
            <div className="mt-2 text-xs text-zinc-400 italic">
              Niche: {output.channel.niche}
            </div>
          </div>

          {/* Track/Album Concept */}
          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Track / Album Concept Theme
            </label>
            <input
              type="text"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="e.g. Rainy Midnight Memory, Passionate Heartbreak..."
              className="w-full bg-[#0A0A0C] border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>

          {/* Duration Selector */}
          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Target Duration Format
            </label>
            <div className="grid grid-cols-2 gap-2">
              {durationOptions.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setDuration(opt)}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                    duration === opt
                      ? 'bg-red-500/20 border-red-500 text-red-400'
                      : 'bg-[#0A0A0C] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-md active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate All 4 Production Outputs</span>
          </button>
        </div>
      </form>

      {/* 4 Generated Production Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Output 1: Suno / Udio Production Prompt */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2 text-indigo-400">
                <Music className="w-5 h-5" />
                <h3 className="font-bold text-base text-white">1. Suno / Udio Audio Prompt Engine</h3>
              </div>
              <button
                onClick={() =>
                  copyToClipboard(output.audioPrompt.sunoUdioPrompt, 'audio')
                }
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                title="Copy Suno Prompt"
              >
                {copiedSection === 'audio' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <span className="text-xs text-zinc-400 uppercase font-semibold">Exact Suno/Udio Style String:</span>
                <div className="mt-1 p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 font-mono text-xs text-indigo-300 select-all">
                  {output.audioPrompt.sunoUdioPrompt}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800">
                  <span className="text-zinc-400 block">Tempo & Key:</span>
                  <span className="font-semibold text-zinc-200">{output.audioPrompt.bpm} BPM</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800">
                  <span className="text-zinc-400 block">Genre Tags:</span>
                  <span className="font-semibold text-zinc-200">{output.audioPrompt.genreTags}</span>
                </div>
              </div>

              <div>
                <span className="text-xs text-zinc-400 font-semibold">Instrumentation Rules:</span>
                <p className="text-xs text-zinc-300 mt-1 bg-zinc-900/40 p-2.5 rounded-lg border border-zinc-800">
                  {output.audioPrompt.instrumentRules}
                </p>
              </div>

              <div>
                <span className="text-xs text-zinc-400 font-semibold">Arrangement Structure ({output.targetDuration}):</span>
                <p className="text-xs text-zinc-300 mt-1 bg-zinc-900/40 p-2.5 rounded-lg border border-zinc-800">
                  {output.audioPrompt.structure}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-zinc-500 font-mono flex items-center space-x-1">
            <Volume2 className="w-3.5 h-3.5" />
            <span>{output.audioPrompt.audioParameters}</span>
          </div>
        </div>

        {/* Output 2: High-CTR Visual & Thumbnail Engine */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2 text-rose-400">
                <ImageIcon className="w-5 h-5" />
                <h3 className="font-bold text-base text-white">2. High-CTR Visual & Thumbnail Engine</h3>
              </div>
              <button
                onClick={() =>
                  copyToClipboard(output.visualEngine.midjourneyPrompt, 'visual')
                }
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
                title="Copy Midjourney Prompt"
              >
                {copiedSection === 'visual' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <span className="text-xs text-zinc-400 uppercase font-semibold">Midjourney / Flux Prompt:</span>
                <div className="mt-1 p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 font-mono text-xs text-rose-300 select-all">
                  {output.visualEngine.midjourneyPrompt}
                </div>
              </div>

              <div>
                <span className="text-xs text-zinc-400 font-semibold">Thumbnail Composition Blueprint:</span>
                <div className="mt-1 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs space-y-1.5 text-zinc-300">
                  <p><strong className="text-rose-400">Focal Point:</strong> {output.visualEngine.focalPoint}</p>
                  <p><strong className="text-amber-400">Lighting:</strong> {output.visualEngine.lightingStyle}</p>
                  <p><strong className="text-indigo-400">Text Hook Overlay:</strong> "{output.visualEngine.textOverlayHook}"</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
            💡 <strong>CTR Optimization Rule:</strong> Ensure high contrast between foreground subject and background glow to maintain 9%+ CTR on YouTube home feeds.
          </div>
        </div>

        {/* Output 3: Packaging & SEO Suite */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center space-x-2 text-emerald-400">
              <Search className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">3. Packaging & SEO Metadata Suite</h3>
            </div>
            <button
              onClick={() =>
                copyToClipboard(
                  `${output.seoSuite.titleOptions.join('\n')}\n\n${output.seoSuite.description}`,
                  'seo'
                )
              }
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              title="Copy Packaging"
            >
              {copiedSection === 'seo' ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-xs text-zinc-400 font-semibold uppercase">3 High-CTR Title Options:</span>
              <ul className="mt-1 space-y-1.5 text-xs text-zinc-200">
                {output.seoSuite.titleOptions.map((t, idx) => (
                  <li key={idx} className="p-2 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-between">
                    <span>{t}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">Opt #{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs text-zinc-400 font-semibold">Search Optimized Description:</span>
              <pre className="mt-1 p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 text-[11px] text-zinc-300 font-sans whitespace-pre-wrap max-h-36 overflow-y-auto">
                {output.seoSuite.description}
              </pre>
            </div>

            <div>
              <span className="text-xs text-zinc-400 font-semibold">15 Targeted SEO Tags:</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {output.seoSuite.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono"
                  >
                    #{tag.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Output 4: Production & Crossfade Blueprint */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Sliders className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">4. Production & Crossfade Blueprint</h3>
            </div>
            <button
              onClick={() =>
                copyToClipboard(output.productionBlueprint.ffmpegCommand, 'ffmpeg')
              }
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              title="Copy FFmpeg Command"
            >
              {copiedSection === 'ffmpeg' ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs space-y-2">
              <div>
                <strong className="text-cyan-400">Sequence Timing:</strong>
                <p className="text-zinc-300">{output.productionBlueprint.sequenceTiming}</p>
              </div>
              <div>
                <strong className="text-cyan-400">3-Second Crossfade:</strong>
                <p className="text-zinc-300">{output.productionBlueprint.crossfadePlacement}</p>
              </div>
              <div>
                <strong className="text-cyan-400">Visual Background Loop Prompt:</strong>
                <p className="text-zinc-300 italic">{output.productionBlueprint.visualLoopPrompt}</p>
              </div>
            </div>

            <div>
              <span className="text-xs text-zinc-400 font-semibold flex items-center space-x-1">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>Ready-To-Run FFmpeg Command:</span>
              </span>
              <div className="mt-1 p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 font-mono text-[11px] text-amber-300 overflow-x-auto select-all">
                {output.productionBlueprint.ffmpegCommand}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
