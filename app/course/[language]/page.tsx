"use client";

import { useParams } from "next/navigation";

const levels = [
  {
    level: "A1",
    title: "Boshlang‘ich",
    description: "Eng asosiy so‘zlar va oddiy gaplardan boshlang.",
    lessons: 30,
    color: "bg-emerald-50",
  },
  {
    level: "A2",
    title: "Elementary",
    description: "Kundalik mavzularda gapirishni rivojlantiring.",
    lessons: 30,
    color: "bg-blue-50",
  },
  {
    level: "B1",
    title: "Intermediate",
    description: "Murakkabroq suhbatlar va grammatikani o‘rganing.",
    lessons: 30,
    color: "bg-violet-50",
  },
  {
    level: "B2",
    title: "Upper Intermediate",
    description: "Erkin va ishonchli muloqot darajasiga chiqing.",
    lessons: 30,
    color: "bg-orange-50",
  },
];

export default function LanguagePage() {
  const params = useParams();

  const language =
    typeof params.language === "string"
      ? params.language
      : "English";

  const formattedLanguage =
    language.charAt(0).toUpperCase() + language.slice(1);

  return (
    <main className="min-h-screen bg-[#f7f8fc]">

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
            href="/courses"
            className="text-sm font-semibold text-slate-600 hover:text-indigo-600"
          >
            ← Kurslar
          </a>

        </div>
      </header>


      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="rounded-[2rem] bg-indigo-600 p-8 text-white md:p-12">

          <p className="text-sm font-bold text-indigo-200">
            KURS
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            {formattedLanguage}
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-indigo-100">
            O‘zingizga mos darajani tanlang va til o‘rganishni
            boshlang.
          </p>

        </div>


        <div className="mt-12">

          <h2 className="text-3xl font-black">
            Darajangizni tanlang
          </h2>

          <p className="mt-2 text-slate-500">
            Keyinchalik darajani o‘zgartirishingiz mumkin.
          </p>


          <div className="mt-8 grid gap-5 md:grid-cols-2">

            {levels.map((item) => (

              <a
                href={`/course/${language}/${item.level.toLowerCase()}`}
                key={item.level}
                className="group rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="flex items-center gap-5">

                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-3xl ${item.color}`}
                  >
                    <span className="text-xl font-black">
                      {item.level}
                    </span>
                  </div>

                  <div className="flex-1">

                    <h3 className="text-xl font-black">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                  </div>

                </div>


                <div className="mt-6 flex items-center justify-between border-t pt-5">

                  <span className="text-sm font-semibold text-slate-500">
                    📚 {item.lessons} ta dars
                  </span>

                  <span className="font-bold text-indigo-600 transition group-hover:translate-x-2">
                    Boshlash →
                  </span>

                </div>

              </a>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}