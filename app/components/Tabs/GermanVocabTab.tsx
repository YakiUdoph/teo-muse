'use client';

import React, { useState } from 'react';
import { DAILY_GERMAN_DATA, GermanWord } from '@/lib/germanData';
import {
  Languages,
  BookOpen,
  Volume2,
  CheckCircle2,
  XCircle,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Flame
} from 'lucide-react';

interface GermanVocabTabProps {
  streakCount: number;
  setStreakCount: React.Dispatch<React.SetStateAction<number>>;
}

export default function GermanVocabTab({
  streakCount,
  setStreakCount
}: GermanVocabTabProps) {
  const [activeWordIdx, setActiveWordIdx] = useState<number>(0);
  const [userFillAnswers, setUserFillAnswers] = useState<Record<number, string>>({});
  const [fillSubmitted, setFillSubmitted] = useState<boolean>(false);
  const [fillScore, setFillScore] = useState<number>(0);

  const placard = DAILY_GERMAN_DATA[0];
  const activeWord: GermanWord = placard.words[activeWordIdx];

  const handleSelectWordAnswer = (qId: number, selected: string) => {
    if (fillSubmitted) return;
    setUserFillAnswers((prev) => ({ ...prev, [qId]: selected }));
  };

  const handleSubmitFill = () => {
    let score = 0;
    placard.fillInTheBlank.forEach((q) => {
      if (userFillAnswers[q.id] === q.correctWord) {
        score += 1;
      }
    });

    setFillScore(score);
    setFillSubmitted(true);
    if (score >= 2) {
      setStreakCount((prev) => prev + 1);
    }
  };

  const handleResetFill = () => {
    setUserFillAnswers({});
    setFillSubmitted(false);
    setFillScore(0);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-card rounded-2xl p-6 border border-zinc-800 bg-gradient-to-r from-[#18181B] via-[#1F1F23] to-[#18181B] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shadow-inner">
            <Languages className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-white">German B1 & B2 Daily Placard</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 border border-amber-500/20 text-amber-400">
                5 Daily Words
              </span>
            </div>
            <p className="text-sm text-zinc-400">
              Interactive flashcards with spoken & written examples, grammar bites, and test cards.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs text-amber-400 font-semibold bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">
          <Flame className="w-4 h-4 animate-pulse" />
          <span>Daily Vocabulary Practice</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN: 5 Vocabulary Flashcards */}
        <div className="lg:col-span-2 space-y-4">
          {/* Word Selection Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            {placard.words.map((w, idx) => (
              <button
                key={w.id}
                onClick={() => setActiveWordIdx(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  activeWordIdx === idx
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                    : 'bg-[#18181B] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="opacity-60 mr-1.5">#{idx + 1}</span>
                {w.word}
                <span className="ml-2 text-[10px] opacity-70">({w.level})</span>
              </button>
            ))}
          </div>

          {/* Active Word Main Placard Card */}
          <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Word #{activeWordIdx + 1} • Level {activeWord.level}
                </span>
                <h3 className="text-3xl font-extrabold text-white mt-1">
                  {activeWord.word}
                </h3>
                <div className="mt-1 flex items-center space-x-3 text-xs text-zinc-400">
                  <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 font-medium">
                    {activeWord.typeAndGender}
                  </span>
                  <span>Plural: <strong className="text-zinc-200">{activeWord.pluralForm}</strong></span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-right">
                <span className="text-xs text-zinc-400 block">English Meaning:</span>
                <span className="text-lg font-bold">{activeWord.englishMeaning}</span>
              </div>
            </div>

            {/* Usage Note */}
            <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs">
              <span className="text-amber-400 font-semibold block mb-1">
                🗣️ Standard Conversational Usage Note:
              </span>
              <p className="text-zinc-300 leading-relaxed">{activeWord.conversationalNote}</p>
            </div>

            {/* 2 Sentence Examples */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-xs space-y-1.5">
                <div className="flex items-center space-x-1.5 text-emerald-400 font-bold">
                  <Volume2 className="w-4 h-4" />
                  <span>1. Casual Spoken German:</span>
                </div>
                <p className="text-zinc-200 italic">"{activeWord.examples.casualSpoken}"</p>
              </div>

              <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-800/40 text-xs space-y-1.5">
                <div className="flex items-center space-x-1.5 text-indigo-400 font-bold">
                  <BookOpen className="w-4 h-4" />
                  <span>2. Formal / Written German:</span>
                </div>
                <p className="text-zinc-200 italic">"{activeWord.examples.formalWritten}"</p>
              </div>
            </div>

            {/* Prev / Next Word Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs">
              <button
                onClick={() => setActiveWordIdx((prev) => Math.max(0, prev - 1))}
                disabled={activeWordIdx === 0}
                className="flex items-center space-x-1 text-zinc-400 hover:text-white disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Word</span>
              </button>

              <span className="text-zinc-500 font-mono">
                {activeWordIdx + 1} / {placard.words.length}
              </span>

              <button
                onClick={() =>
                  setActiveWordIdx((prev) => Math.min(placard.words.length - 1, prev + 1))
                }
                disabled={activeWordIdx === placard.words.length - 1}
                className="flex items-center space-x-1 text-zinc-400 hover:text-white disabled:opacity-30"
              >
                <span>Next Word</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grammar Bite Card */}
          <div className="glass-card rounded-2xl p-6 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-amber-400">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-bold text-base text-white">{placard.grammarBite.title}</h3>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                {placard.grammarBite.level} Rule
              </span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              {placard.grammarBite.ruleExplanation}
            </p>

            <div className="p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 text-xs text-amber-300 font-mono">
              Example: {placard.grammarBite.exampleSentence}
            </div>

            <p className="text-[11px] text-zinc-400 italic">
              💡 Pro Tip: {placard.grammarBite.proTip}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Fill-in-the-Blank Test Card */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 pb-3 border-b border-zinc-800 text-amber-400">
              <BookOpen className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">Fill-in-the-Blank Test Card</h3>
            </div>

            <div className="mt-4 space-y-4">
              {placard.fillInTheBlank.map((q, idx) => (
                <div key={q.id} className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs">
                  <span className="text-amber-400 font-bold">Test #{idx + 1}:</span>
                  <p className="text-zinc-200 font-medium">{q.sentenceWithBlank}</p>
                  <p className="text-[11px] text-zinc-400 italic">"{q.translation}"</p>

                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = userFillAnswers[q.id] === opt;
                      const isCorrect = q.correctWord === opt;
                      let btnStyle = 'bg-[#0A0A0C] border-zinc-800 text-zinc-300 hover:border-zinc-700';

                      if (fillSubmitted) {
                        if (isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                        else if (isSelected) btnStyle = 'bg-red-500/20 border-red-500 text-red-300';
                      } else if (isSelected) {
                        btnStyle = 'bg-amber-500/20 border-amber-500 text-amber-300 font-medium';
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectWordAnswer(q.id, opt)}
                          className={`p-2 rounded-lg border text-xs text-center transition-all ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            {!fillSubmitted ? (
              <button
                onClick={handleSubmitFill}
                disabled={Object.keys(userFillAnswers).length < placard.fillInTheBlank.length}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-all disabled:opacity-40"
              >
                Verify Answers & Claim Points
              </button>
            ) : (
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center justify-between">
                  <span>Score: {fillScore} / {placard.fillInTheBlank.length}</span>
                  <span className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Streak updated!</span>
                  </span>
                </div>
                <button
                  onClick={handleResetFill}
                  className="w-full py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-all"
                >
                  Retake Test
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
