"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();

  const language = params.language as string;
  const level = params.level as string;
  const lesson = params.lesson as string;

  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const question = "Hello so‘zining tarjimasi nima?";

  const answers = [
    "Salom",
    "Rahmat",
    "Xayr",
    "Kitob",
  ];

  const correctAnswer = "Salom";

  function checkAnswer(answer: string) {
    setSelected(answer);

    if (answer === correctAnswer) {
      setCompleted(true);
    }
  }

  function speak(text: string) {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.rate = 0.8;
    speech.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  }
}
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <button
            onClick={() =>
              router.push(`/course/${language}/${level}`)
            }
            className="text-sm text-slate-300 hover:text-white"
          >
            ← Darslar
          </button>

          <div className="font-bold">
            Til <span className="text-yellow-400">Academy</span>
          </div>

          <div className="text-sm text-slate-400">
            Dars {lesson} / 5
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="mx-auto max-w-5xl px-6 pt-8">
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-1/5 rounded-full bg-yellow-400" />
        </div>
      </div>

      {/* Lesson */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8">
          <p className="mb-3 text-sm font-medium text-yellow-400">
            {level.toUpperCase()} • Vocabulary
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Salomlashish
          </h1>

          <p className="mt-3 text-slate-400">
            Ingliz tilida asosiy salomlashish so‘zlarini o‘rganing.
          </p>
        </div>

        {/* Vocabulary */}
        <div className="grid gap-4 sm:grid-cols-2">
         <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-2xl font-bold">Hello</p>
      <p className="mt-2 text-slate-400">Salom</p>
    </div>

    <button
      onClick={() => speak("Hello")}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400 text-xl text-slate-950 transition hover:scale-105"
    >
      🔊
    </button>
  </div>
</div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-2xl font-bold">Hi</p>
            <p className="mt-2 text-slate-400">Salom</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-2xl font-bold">Good morning</p>
            <p className="mt-2 text-slate-400">Xayrli tong</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-2xl font-bold">Good evening</p>
            <p className="mt-2 text-slate-400">Xayrli kech</p>
          </div>
        </div>

        {/* Exercise */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <p className="mb-2 text-sm text-slate-400">
            Test
          </p>

          <h2 className="text-xl font-bold">
            {question}
          </h2>

          <div className="mt-6 grid gap-3">
            {answers.map((answer) => {
              const isSelected = selected === answer;
              const isCorrect = answer === correctAnswer;

              let style =
                "border-white/10 bg-slate-900 hover:border-yellow-400";

              if (isSelected && isCorrect) {
                style = "border-green-500 bg-green-500/10";
              }

              if (isSelected && !isCorrect) {
                style = "border-red-500 bg-red-500/10";
              }

              return (
                <button
                  key={answer}
                  onClick={() => checkAnswer(answer)}
                  className={`rounded-xl border p-4 text-left transition ${style}`}
                >
                  {answer}
                </button>
              );
            })}
          </div>

          {/* Result */}
          {selected && (
            <div className="mt-6">
              {completed ? (
                <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4">
                  <p className="font-semibold text-green-400">
                    ✓ To‘g‘ri javob!
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Siz +10 XP oldingiz.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                  <p className="font-semibold text-red-400">
                    ✕ Noto‘g‘ri javob
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Qaytadan urinib ko‘ring.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Continue */}
        {completed && (
          <button
            onClick={() =>
              router.push(`/course/${language}/${level}`)
            }
            className="mt-6 w-full rounded-xl bg-yellow-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-yellow-300"
          >
            Darsni yakunlash →
          </button>
        )}
      </section>
    </main>
  );
}