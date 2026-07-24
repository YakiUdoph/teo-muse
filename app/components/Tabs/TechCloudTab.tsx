'use client';

import React, { useState } from 'react';
import { DAILY_TECH_LESSONS, DailyTechPlacard } from '@/lib/techLessons';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  Code2,
  BookOpen,
  Terminal,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Flame,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface TechCloudTabProps {
  streakCount: number;
  setStreakCount: React.Dispatch<React.SetStateAction<number>>;
}

export default function TechCloudTab({
  streakCount,
  setStreakCount
}: TechCloudTabProps) {
  const [dayIndex, setDayIndex] = useState<number>(0);
  const [copiedBoilerplate, setCopiedBoilerplate] = useState<boolean>(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  const lesson: DailyTechPlacard = DAILY_TECH_LESSONS[dayIndex];

  const handleSelectOption = (qId: number, oIdx: number) => {
    if (isQuizSubmitted) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: oIdx }));
  };

  const handleCopyBoilerplate = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedBoilerplate(true);
    setTimeout(() => setCopiedBoilerplate(false), 2000);
  };

  const handleSubmitQuiz = async () => {
    let score = 0;
    lesson.quiz.questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });

    setQuizScore(score);
    setIsQuizSubmitted(true);

    if (score >= 2) {
      const newStreak = streakCount + 1;
      setStreakCount(newStreak);

      if (isSupabaseConfigured()) {
        try {
          await supabase.from('learning_progress').insert({
            user_id: 'default_user',
            streak_count: newStreak,
            mental_model_completed: true,
            challenge_completed: true,
            quiz_score: score
          });
        } catch (err) {
          console.error('Error updating streak in Supabase:', err);
        }
      }
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setIsQuizSubmitted(false);
    setQuizScore(0);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner & Day Navigator */}
      <div className="glass-card rounded-2xl p-6 border border-zinc-800 bg-gradient-to-r from-[#18181B] via-[#1F1F23] to-[#18181B] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-inner">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-white">Beginner Tech & Cloud Placards</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                {lesson.mentalModel.category}
              </span>
            </div>
            <p className="text-sm text-zinc-400">
              Zero jargon, everyday real-world analogies, hands-on code, and instant streak quizzes.
            </p>
          </div>
        </div>

        {/* Carousel Navigator Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setDayIndex((prev) => Math.max(0, prev - 1));
              handleResetQuiz();
            }}
            disabled={dayIndex === 0}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white disabled:opacity-30 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-sm font-semibold text-zinc-200">
            Day {lesson.dayNumber} of {DAILY_TECH_LESSONS.length}
          </span>

          <button
            onClick={() => {
              setDayIndex((prev) => Math.min(DAILY_TECH_LESSONS.length - 1, prev + 1));
              handleResetQuiz();
            }}
            disabled={dayIndex === DAILY_TECH_LESSONS.length - 1}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white disabled:opacity-30 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 3-Card Carousel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CARD 1: 10-Min Mental Model */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 pb-3 border-b border-zinc-800 text-cyan-400">
              <BookOpen className="w-5 h-5" />
              <h3 className="font-bold text-base text-white">Card 1: 10-Min Mental Model</h3>
            </div>

            <div className="mt-4 space-y-3">
              <h4 className="text-lg font-bold text-cyan-300">{lesson.mentalModel.title}</h4>

              <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-800/40 text-xs space-y-1.5">
                <strong className="text-cyan-400 text-sm block">
                  Analogy: {lesson.mentalModel.analogyTitle}
                </strong>
                <p className="text-zinc-300 leading-relaxed">
                  {lesson.mentalModel.analogyText}
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold text-zinc-400 uppercase">Visual ASCII Mental Model:</span>
                <pre className="mt-1.5 p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 font-mono text-[11px] text-emerald-400 overflow-x-auto">
                  {lesson.mentalModel.asciiDiagram}
                </pre>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-300">
            💡 <strong>Key Takeaway:</strong> {lesson.mentalModel.keyTakeaway}
          </div>
        </div>

        {/* CARD 2: 30-Min Hands-on Beginner Challenge */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2 text-indigo-400">
                <Terminal className="w-5 h-5" />
                <h3 className="font-bold text-base text-white">Card 2: 30-Min Beginner Challenge</h3>
              </div>
              <button
                onClick={() => handleCopyBoilerplate(lesson.challenge.boilerplateCopy)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center space-x-1 transition-colors"
                title="Copy Boilerplate Code"
              >
                {copiedBoilerplate ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <h4 className="text-base font-bold text-indigo-300">{lesson.challenge.title}</h4>
              <p className="text-xs text-zinc-400">{lesson.challenge.objective}</p>

              <div>
                <span className="text-xs font-semibold text-zinc-400 uppercase">Step-by-Step Code Snippet Box:</span>
                <pre className="mt-1.5 p-3 rounded-xl bg-[#0A0A0C] border border-zinc-800 font-mono text-xs text-indigo-300 overflow-x-auto">
                  {lesson.challenge.starterCode}
                </pre>
              </div>

              <div>
                <span className="text-xs font-semibold text-zinc-400 uppercase">Expected Terminal Output:</span>
                <div className="mt-1 p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-xs text-emerald-400">
                  {lesson.challenge.expectedOutput}
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-800/40 text-xs text-indigo-300">
            🎯 <strong>Beginner Hint:</strong> {lesson.challenge.hint}
          </div>
        </div>

        {/* CARD 3: 20-Min Check-in Quiz */}
        <div className="glass-card rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2 text-amber-400">
                <HelpCircle className="w-5 h-5" />
                <h3 className="font-bold text-base text-white">Card 3: 20-Min Check-in Quiz</h3>
              </div>
              <div className="flex items-center space-x-1 text-xs text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded-full">
                <Flame className="w-3.5 h-3.5" />
                <span>+1 Streak</span>
              </div>
            </div>

            <div className="mt-4 space-y-4 max-h-[420px] overflow-y-auto pr-1">
              {lesson.quiz.questions.map((q, idx) => (
                <div key={q.id} className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                  <p className="text-xs font-semibold text-zinc-200">
                    Q{idx + 1}: {q.question}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = quizAnswers[q.id] === oIdx;
                      const isCorrect = q.correctIndex === oIdx;
                      let btnStyle = 'bg-[#0A0A0C] border-zinc-800 text-zinc-300 hover:border-zinc-700';

                      if (isQuizSubmitted) {
                        if (isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-medium';
                        else if (isSelected) btnStyle = 'bg-red-500/20 border-red-500 text-red-300';
                      } else if (isSelected) {
                        btnStyle = 'bg-amber-500/20 border-amber-500 text-amber-300 font-medium';
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectOption(q.id, oIdx)}
                          className={`w-full text-left p-2 rounded-lg border text-xs transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {isQuizSubmitted && isCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                          {isQuizSubmitted && isSelected && !isCorrect && <XCircle className="w-3.5 h-3.5 text-red-400" />}
                        </button>
                      );
                    })}
                  </div>

                  {isQuizSubmitted && (
                    <p className="text-[11px] text-zinc-400 italic pt-1">
                      {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            {!isQuizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(quizAnswers).length < lesson.quiz.questions.length}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-all disabled:opacity-40"
              >
                Submit Quiz & Update Streak in Supabase
              </button>
            ) : (
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center justify-between">
                  <span>Score: {quizScore} / {lesson.quiz.questions.length}</span>
                  <span className="flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Streak persisted!</span>
                  </span>
                </div>
                <button
                  onClick={handleResetQuiz}
                  className="w-full py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-all"
                >
                  Try Quiz Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
