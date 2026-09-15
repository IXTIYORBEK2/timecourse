const courses = [
  {
    flag: "🇬🇧",
    name: "English",
    description: "Ingliz tilini noldan boshlab o‘rganing.",
    levels: "A1 — C1",
    lessons: 120,
  },
  {
    flag: "🇩🇪",
    name: "Deutsch",
    description: "Germaniya uchun nemis tilini o‘rganing.",
    levels: "A1 — C1",
    lessons: 96,
  },
  {
    flag: "🇷🇺",
    name: "Русский",
    description: "Rus tilida erkin muloqot qilishni boshlang.",
    levels: "A1 — B2",
    lessons: 80,
  },
  {
    flag: "🇰🇷",
    name: "한국어",
    description: "Koreys tilini zamonaviy metod orqali o‘rganing.",
    levels: "A1 — B2",
    lessons: 72,
  },
];

export default function CoursesPage() {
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
            href="/"
            className="text-sm font-semibold text-slate-600 hover:text-indigo-600"
          >
            ← Bosh sahifa
          </a>

        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="max-w-2xl">

          <p className="font-bold text-indigo-600">
            📚 Barcha kurslar
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-5xl">
            O‘zingizga kerakli tilni tanlang
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-500">
            Darajangizga mos kursni tanlang va bugunoq o‘rganishni boshlang.
          </p>

        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {courses.map((course) => (

            <a
              href={`/course/${course.name.toLowerCase()}`}
              key={course.name}
              className="group rounded-[2rem] border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-2xl"
            >

              <div className="flex items-start justify-between">

                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-50 text-5xl">
                  {course.flag}
                </div>

                <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600">
                  {course.levels}
                </span>

              </div>

              <h2 className="mt-7 text-2xl font-black">
                {course.name}
              </h2>

              <p className="mt-3 leading-7 text-slate-500">
                {course.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t pt-5">

                <span className="text-sm font-medium text-slate-500">
                  📖 {course.lessons} ta dars
                </span>

                <span className="font-black text-indigo-600 transition group-hover:translate-x-2">
                  Boshlash →
                </span>

              </div>

            </a>

          ))}

        </div>

      </section>

    </main>
  );
}