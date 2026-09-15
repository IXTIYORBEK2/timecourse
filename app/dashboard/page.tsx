"use client";

import Link from "next/link";

export default function DashboardPage() {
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

          <div className="flex items-center gap-4">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">
                Ixtiyor
              </p>

              <p className="text-xs text-slate-500">
                Beginner
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
              I
            </div>

          </div>

        </div>
      </header>


      {/* DASHBOARD */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        {/* WELCOME */}
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            Xush kelibsiz 👋
          </p>

          <h2 className="mt-2 text-4xl font-black">
            O‘rganishni davom ettiring
          </h2>

          <p className="mt-3 text-slate-500">
            Bugungi maqsadingizni bajaring va streakni saqlang.
          </p>
        </div>


        {/* STATS */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <Stat
            icon="🔥"
            title="Streak"
            value="7 kun"
            text="Ketma-ket"
          />

          <Stat
            icon="⭐"
            title="XP"
            value="1,240"
            text="Umumiy XP"
          />

          <Stat
            icon="📚"
            title="Darslar"
            value="24"
            text="Tugatilgan"
          />

          <Stat
            icon="🏆"
            title="Achievement"
            value="8"
            text="Badge"
          />

        </div>


        {/* MAIN GRID */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* CONTINUE LEARNING */}
          <div className="lg:col-span-2 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-semibold text-indigo-600">
                  Davom eting
                </p>

                <h3 className="mt-1 text-2xl font-black">
                  English — A1
                </h3>
              </div>

              <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-600">
                35%
              </span>

            </div>


            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[35%] rounded-full bg-indigo-600" />
            </div>


            <div className="mt-7 rounded-2xl bg-slate-50 p-5">

              <p className="text-sm text-slate-500">
                Keyingi dars
              </p>

              <h4 className="mt-2 text-xl font-bold">
                O‘zingizni tanishtirish
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Speaking • 12 min
              </p>

              <Link
                href="/course/english/a1/lesson/2"
                className="mt-5 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
              >
                Darsni boshlash →
              </Link>

            </div>

          </div>


          {/* DAILY GOAL */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">

            <p className="text-sm font-semibold text-indigo-600">
              Bugungi maqsad
            </p>

            <h3 className="mt-2 text-2xl font-black">
              15 daqiqa
            </h3>

            <div className="mx-auto mt-7 flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-indigo-100">

              <div className="text-center">

                <p className="text-3xl font-black text-indigo-600">
                  10
                </p>

                <p className="text-sm text-slate-500">
                  / 15 min
                </p>

              </div>

            </div>

            <p className="mt-6 text-center text-sm text-slate-500">
              Yana 5 daqiqa qoldi 🔥
            </p>

          </div>

        </div>


        {/* MY COURSES */}
        <div className="mt-10">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-semibold text-indigo-600">
                Mening kurslarim
              </p>

              <h3 className="mt-1 text-2xl font-black">
                O‘rganayotgan tillar
              </h3>
            </div>

            <Link
              href="/courses"
              className="text-sm font-bold text-indigo-600 hover:text-indigo-700"
            >
              Barchasi →
            </Link>

          </div>


          <div className="mt-6 grid gap-5 md:grid-cols-2">

            <Course
              flag="🇬🇧"
              name="English"
              level="A1"
              progress="35%"
              href="/course/english"
            />

            <Course
              flag="🇩🇪"
              name="Deutsch"
              level="A1"
              progress="12%"
              href="/course/deutsch"
            />

          </div>

        </div>


        {/* ACHIEVEMENTS */}
        <div className="mt-10">

          <p className="text-sm font-semibold text-indigo-600">
            Yutuqlar
          </p>

          <h3 className="mt-1 text-2xl font-black">
            Achievementlar
          </h3>


          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <Achievement
              icon="🔥"
              title="7 kunlik streak"
              text="7 kun davomida o‘qing"
            />

            <Achievement
              icon="⭐"
              title="1000 XP"
              text="1000 XP to‘plang"
            />

            <Achievement
              icon="📚"
              title="20 dars"
              text="20 ta darsni tugating"
            />

            <Achievement
              icon="🎯"
              title="Perfect"
              text="Testni xatosiz bajaring"
            />

          </div>

        </div>

      </section>

    </main>
  );
}


/* STAT */

function Stat({
  icon,
  title,
  value,
  text,
}: {
  icon: string;
  title: string;
  value: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="flex items-center justify-between">

        <span className="text-3xl">
          {icon}
        </span>

        <span className="text-sm font-semibold text-slate-400">
          {title}
        </span>

      </div>

      <p className="mt-5 text-3xl font-black">
        {value}
      </p>

      <p className="mt-1 text-sm text-slate-500">
        {text}
      </p>

    </div>
  );
}


/* COURSE */

function Course({
  flag,
  name,
  level,
  progress,
  href,
}: {
  flag: string;
  name: string;
  level: string;
  progress: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
    >

      <div className="flex items-center gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-3xl">
          {flag}
        </div>

        <div className="flex-1">

          <h4 className="font-black">
            {name}
          </h4>

          <p className="text-sm text-slate-500">
            {level}
          </p>

        </div>

        <span className="font-bold text-indigo-600">
          {progress}
        </span>

      </div>


      <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">

        <div
          className="h-full rounded-full bg-indigo-600"
          style={{ width: progress }}
        />

      </div>

    </Link>
  );
}


/* ACHIEVEMENT */

function Achievement({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
        {icon}
      </div>

      <h4 className="mt-5 font-black">
        {title}
      </h4>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {text}
      </p>

    </div>
  );
}