"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RotateCcw } from "lucide-react";
import SectionLabel from "./ui/SectionLabel";
import Stamp from "./ui/Stamp";
import { QUIZ } from "@/data/quiz";

const levelColor: Record<string, string> = {
  基礎: "text-sage border-sage/40",
  進階: "text-stamp border-stamp/40",
};

const sourceColor: Record<string, string> = {
  魯般: "text-stamp",
  鄙人: "text-sage",
  通論: "text-lavender",
};

export default function QuizPage() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    QUIZ.map(() => null)
  );
  const [done, setDone] = useState(false);

  const q = QUIZ[idx];
  const isLocked = picked !== null;
  const correct = isLocked && picked === q.ans;

  const pick = (i: number) => {
    if (isLocked) return;
    setPicked(i);
    const next = [...answers];
    next[idx] = i;
    setAnswers(next);
  };

  const nextQ = () => {
    if (idx === QUIZ.length - 1) {
      setDone(true);
      return;
    }
    setIdx(idx + 1);
    setPicked(answers[idx + 1]);
  };

  const prevQ = () => {
    if (idx === 0) return;
    setIdx(idx - 1);
    setPicked(answers[idx - 1]);
  };

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setAnswers(QUIZ.map(() => null));
    setDone(false);
  };

  const score = answers.filter((a, i) => a === QUIZ[i].ans).length;

  if (done) {
    const pass = score >= 10;
    return (
      <section id="quiz" className="relative py-24 md:py-32 px-6 md:px-10">
        <div className="mx-auto max-w-prose2">
          <SectionLabel
            number="04"
            eyebrow="Self Check · Result"
            title="答題回顧"
            accent="mustard"
          />

          <div className="rounded-2xl bg-paper border border-ink/8 p-10 md:p-14 text-center">
            <div className="flex justify-center mb-8">
              <Stamp
                variant={pass ? "stamp" : "ink"}
                size={120}
                label={pass ? "通過" : "再來"}
                sub={pass ? "Passed" : "Try Again"}
                rotate={pass ? -8 : 6}
              />
            </div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">
              Your Score
            </div>
            <div className="flex items-baseline justify-center gap-2 mb-3">
              <span className="font-display text-7xl md:text-8xl font-bold text-ink leading-none">
                {score}
              </span>
              <span className="font-display text-3xl text-ink-3">/</span>
              <span className="font-display text-3xl text-ink-3">{QUIZ.length}</span>
            </div>
            <p className="text-[13px] text-ink-2 tracking-[0.1em] mb-10">
              {pass
                ? "掌握了郁離子的用才哲學與遠見之道"
                : "再讀一次課文，把握每個部件的比喻與兩篇的對照"}
            </p>

            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 max-w-xl mx-auto mb-10">
              {QUIZ.map((item, i) => {
                const a = answers[i];
                const isCorrect = a === item.ans;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setIdx(i);
                      setPicked(a);
                      setDone(false);
                    }}
                    className={`aspect-square rounded-md border text-[11px] font-display font-bold transition-all ${
                      isCorrect
                        ? "bg-sage-soft border-sage text-sage"
                        : "bg-rose-soft border-rose text-stamp"
                    } hover:scale-105`}
                    title={`第 ${i + 1} 題`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center gap-2 text-[12px] tracking-[0.25em] uppercase text-ink-3 hover:text-ink transition-colors"
            >
              <RotateCcw size={14} />
              Retake · 重新測驗
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="mx-auto max-w-prose2">
        <SectionLabel
          number="04"
          eyebrow="Self Check"
          title="小測驗"
          accent="mustard"
        />

        {/* 進度 */}
        <div className="flex items-baseline justify-between mb-8">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-6xl md:text-7xl font-bold text-ink leading-none">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-2xl text-ink-3">
              / {String(QUIZ.length).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-[10px] tracking-[0.3em] uppercase px-2.5 py-1 rounded-full border ${
                levelColor[q.level]
              }`}
            >
              {q.level}
            </span>
            <span
              className={`text-[10px] tracking-[0.3em] uppercase ${
                sourceColor[q.source]
              }`}
            >
              {q.source}
            </span>
          </div>
        </div>

        {/* 題目卡 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl bg-paper border border-ink/10 p-8 md:p-10"
          >
            <p className="font-serif text-lg md:text-xl text-ink leading-[1.85] tracking-[0.04em] mb-8">
              {q.q}
            </p>

            <div className="space-y-3 mb-8">
              {q.opts.map((opt, i) => {
                const isCorrect = i === q.ans;
                const isPicked = picked === i;
                let cls =
                  "border-ink/15 bg-paper text-ink hover:border-ink/35 hover:bg-bg/40";
                if (isLocked) {
                  if (isCorrect) {
                    cls = "border-sage bg-sage-soft text-ink";
                  } else if (isPicked) {
                    cls = "border-rose bg-rose-soft text-ink";
                  } else {
                    cls = "border-ink/10 bg-paper text-ink-3 opacity-60";
                  }
                }
                return (
                  <button
                    key={i}
                    onClick={() => pick(i)}
                    disabled={isLocked}
                    className={`w-full text-left border rounded-xl px-5 py-4 transition-all flex items-baseline gap-4 ${cls}`}
                  >
                    <span className="font-display text-sm font-bold tracking-wider flex-shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1 text-[14px] leading-[1.8]">
                      {opt}
                    </span>
                    {isLocked && isCorrect && (
                      <Check size={16} className="text-sage flex-shrink-0" />
                    )}
                    {isLocked && isPicked && !isCorrect && (
                      <X size={16} className="text-stamp flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {isLocked && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`rounded-xl border-l-4 pl-5 pr-6 py-5 mb-2 ${
                    correct
                      ? "border-sage bg-sage-soft/60"
                      : "border-rose bg-rose-soft/50"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-[10px] tracking-[0.3em] uppercase font-medium ${
                        correct ? "text-sage" : "text-stamp"
                      }`}
                    >
                      {correct ? "Correct · 答對" : "Incorrect · 答錯"}
                    </span>
                  </div>
                  <p className="text-[13px] text-ink-2 leading-[1.95]">
                    {q.exp}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* nav */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={prevQ}
            disabled={idx === 0}
            className="text-[11px] tracking-[0.3em] uppercase text-ink-3 hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ← Prev
          </button>

          <div className="flex gap-1.5">
            {QUIZ.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === idx
                    ? "bg-ink w-4"
                    : answers[i] !== null
                    ? "bg-ink-3"
                    : "bg-ink/15"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextQ}
            disabled={!isLocked}
            className="text-[11px] tracking-[0.3em] uppercase text-ink hover:text-stamp disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {idx === QUIZ.length - 1 ? "Finish →" : "Next →"}
          </button>
        </div>
      </div>
    </section>
  );
}
