"use client";

import { useParams } from "next/navigation";

const lessons = [
  {
    number: 1,
    title: "Salomlashish",
    description: "Hello, Hi, Good morning",
    type: "Vocabulary",
    time: "10 min",
  },
  {
    number: 2,
    title: "O‘zingizni tanishtirish",
    description: "My name is..., I am...",
    type: "Speaking",
    time: "12 min",
  },
  {
    number: 3,
    title: "Sonlar",
    description: "Numbers 1–100",
    type: "Vocabulary",
    time: "10 min",
  },
  {
    number: 4,
    title: "To be fe’li",
    description: "I am, You are, He is...",
    type: "Grammar",
    time: "15 min",
  },
  {
    number: 5,
    title: "Kundalik so‘zlar",
    description: "Eng ko‘p ishlatiladigan 30 ta so‘z",
    type: "Vocabulary",
    time: "12 min",
  },
];

export default function LevelPage() {
  const params = useParams();

  const language =
    typeof params.language === "string"
      ? params.language
      : "english";

  const level =
    typeof params.level === "string"
      ? params.level.toUpperCase()
      : "A1";

  return (
    <main className="min-h-screen bg-[#f7f8fc]">

      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="/" className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 font-bold text-white">
              T
            </div>

            <span className="text-xl font-black">
              Til Academy
            </span>

          </a>

          <a
            href={`/course/${language}`}
            className="text-sm font-semibold text-slate-600 hover:text-indigo-600"
          >
            ← {level}
          </a>

        </div>
      </header>


      {/* COURSE HEADER */}
      <section className="mx-auto max-w-5xl px-6 pt-12">

        <div className="rounded-[2rem] bg-indigo-600 p-8 text-white md:p-10">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>

              <p className="text-sm font-bold text-indigo-200">
                {language.toUpperCase()} KURSI
              </p>

              <h1 className="mt-2 text-4xl font-black">
                {level} — Boshlang‘ich daraja
              </h1>

              <p className="mt-3 max-w-xl leading-7 text-indigo-100">
                Boshlang‘ich darajada eng kerakli so‘zlar,
                grammatika va kundalik suhbatlarni o‘rganing.
              </p>

            </div>

            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-white/15 text-3xl font-black">
              {level}
            </div>

          </div>


          {/* PROGRESS */}

          <div className="mt-8">

            <div className="mb-2 flex justify-between text-sm">

              <span>
                Progress
              </span>

              <span className="font-bold">
                0%
              </span>

            </div>

            <div className="h-3 overflow-hidden rounded-full bg-white/20">

              <div className="h-full w-0 rounded-full bg-white" />

            </div>

          </div>

        </div>

      </section>


      {/* LESSONS */}

      <section className="mx-auto max-w-5xl px-6 py-12">

        <div className="mb-7">

          <h2 className="text-3xl font-black">
            Darslar
          </h2>

          <p className="mt-2 text-slate-500">
            Darslarni ketma-ket bajaring va darajangizni oshiring.
          </p>

        </div>


        <div className="space-y-4">

          {lessons.map((lesson, index) => (

            <a
              href={`/course/${language}/${params.level}/lesson/${lesson.number}`}
              key={lesson.number}
              className="group block rounded-3xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
            >

              <div className="flex items-center gap-5">

                {/* NUMBER */}

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-lg font-black text-slate-600 group-hover:bg-indigo-600 group-hover:text-white">
                  {lesson.number}
                </div>


                {/* INFO */}

                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center gap-3">

                    <h3 className="text-lg font-black">
                      {lesson.title}
                    </h3>

                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                      {lesson.type}
                    </span>

                  </div>

                  <p className="mt-1 text-sm text-slate-500">
                    {lesson.description}
                  </p>

                </div>


                {/* TIME */}

                <div className="hidden text-right sm:block">

                  <p className="text-sm font-semibold text-slate-500">
                    ⏱ {lesson.time}
                  </p>

                  <p className="mt-1 font-bold text-indigo-600">
                    Boshlash →
                  </p>

                </div>

              </div>

            </a>

          ))}

        </div>

      </section>

    </main>
  );
}