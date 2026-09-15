import Link from "next/link";

const languages = [
  {
    flag: "🇬🇧",
    name: "English",
    slug: "english",
    level: "A1 — C1",
    lessons: 120,
  },
  {
    flag: "🇩🇪",
    name: "Deutsch",
    slug: "deutsch",
    level: "A1 — C1",
    lessons: 96,
  },
  {
    flag: "🇷🇺",
    name: "Русский",
    slug: "russian",
    level: "A1 — B2",
    lessons: 80,
  },
  {
    flag: "🇰🇷",
    name: "한국어",
    slug: "korean",
    level: "A1 — B2",
    lessons: 72,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">

      {/* NAVBAR */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white">
              T
            </div>

            <div>
              <h1 className="text-xl font-bold">
                Til Academy
              </h1>

              <p className="text-xs text-slate-500">
                Learn. Practice. Master.
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">

            <Link
              href="/"
              className="text-sm font-medium text-slate-700 hover:text-indigo-600"
            >
              Bosh sahifa
            </Link>

            <Link
              href="#courses"
              className="text-sm font-medium text-slate-700 hover:text-indigo-600"
            >
              Kurslar
            </Link>

            <Link
              href="#features"
              className="text-sm font-medium text-slate-700 hover:text-indigo-600"
            >
              Imkoniyatlar
            </Link>

          </nav>

          <Link
            href="/login"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Kirish
          </Link>

        </div>
      </header>


      {/* HERO */}
      <section className="relative overflow-hidden">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">

          <div>

            <div className="mb-6 inline-flex rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">
              🚀 Zamonaviy til o‘rganish platformasi
            </div>

            <h2 className="max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-6xl">
              Yangi tilni
              <span className="text-indigo-600">
                {" "}oson va qiziqarli{" "}
              </span>
              o‘rganing.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Ingliz, nemis, rus va boshqa tillarni interaktiv
              darslar, testlar va amaliy mashqlar orqali o‘rganing.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="/courses"
                className="rounded-2xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Kursni boshlash →
              </Link>

              <Link
                href="/courses"
                className="rounded-2xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                Kurslarni ko‘rish
              </Link>

            </div>

            <div className="mt-10 flex gap-10">

              <div>
                <p className="text-2xl font-black">10K+</p>
                <p className="text-sm text-slate-500">
                  O‘quvchilar
                </p>
              </div>

              <div>
                <p className="text-2xl font-black">500+</p>
                <p className="text-sm text-slate-500">
                  Darslar
                </p>
              </div>

              <div>
                <p className="text-2xl font-black">4.9/5</p>
                <p className="text-sm text-slate-500">
                  Baholash
                </p>
              </div>

            </div>

          </div>


          {/* HERO CARD */}

          <div className="relative">

            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-200 blur-3xl" />

            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    Bugungi progress
                  </p>

                  <h3 className="mt-1 text-2xl font-black">
                    75%
                  </h3>
                </div>

                <div className="text-4xl">
                  🔥
                </div>

              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[75%] rounded-full bg-indigo-600" />
              </div>

              <div className="mt-8 rounded-2xl bg-slate-50 p-5">

                <p className="text-sm font-semibold text-slate-500">
                  Keyingi dars
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  English — Present Simple
                </h3>

                <div className="mt-4 flex items-center justify-between">

                  <span className="text-sm text-slate-500">
                    📚 Grammar
                  </span>

                  <span className="font-bold text-indigo-600">
                    15 min
                  </span>

                </div>

              </div>

              <Link
                href="/course/english/a1/lesson/1"
                className="mt-5 block w-full rounded-2xl bg-indigo-600 py-4 text-center font-bold text-white transition hover:bg-indigo-700"
              >
                Darsni davom ettirish
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* COURSES */}

      <section id="courses" className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10">

            <p className="font-semibold text-indigo-600">
              Kurslar
            </p>

            <h2 className="mt-2 text-4xl font-black">
              O‘rganishni boshlang
            </h2>

            <p className="mt-3 text-slate-500">
              O‘zingizga kerakli tilni tanlang.
            </p>

          </div>


          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {languages.map((language) => (

              <Link
                key={language.name}
                href={`/course/${language.slug}`}
                className="group cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-4xl">
                  {language.flag}
                </div>

                <h3 className="mt-6 text-xl font-black">
                  {language.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {language.level}
                </p>

                <div className="mt-5 flex items-center justify-between text-sm">

                  <span className="text-slate-500">
                    📚 {language.lessons} dars
                  </span>

                  <span className="font-bold text-indigo-600 transition group-hover:translate-x-1">
                    →
                  </span>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* FEATURES */}

      <section id="features" className="py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-2xl text-center">

            <p className="font-semibold text-indigo-600">
              Nega Til Academy?
            </p>

            <h2 className="mt-3 text-4xl font-black">
              Oddiy kurs emas.
            </h2>

            <p className="mt-4 text-slate-500">
              Til o‘rganishni odatga aylantiradigan tizim.
            </p>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <Feature
              icon="🎯"
              title="Aniq maqsad"
              text="Har kuni o‘zingizga kerakli miqdorda dars bajaring."
            />

            <Feature
              icon="🔥"
              title="Streak"
              text="Har kuni mashq qiling va ketma-ket kunlar rekordini oshiring."
            />

            <Feature
              icon="🏆"
              title="Achievement"
              text="Natijalaringiz uchun badge va XP yig‘ing."
            />

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-slate-200 bg-white py-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 text-sm text-slate-500 md:flex-row">

          <p>
            © 2026 Til Academy
          </p>

          <p>
            Learn. Practice. Master.
          </p>

        </div>

      </footer>

    </main>
  );
}


function Feature({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
        {icon}
      </div>

      <h3 className="mt-6 text-xl font-black">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-500">
        {text}
      </p>

    </div>
  );
}