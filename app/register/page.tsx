"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Parollar bir xil emas!");
      return;
    }

    alert("Ro‘yxatdan o‘tish demo rejimida muvaffaqiyatli!");
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">

      {/* HEADER */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center px-6 py-5">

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

        </div>
      </header>


      {/* REGISTER */}
      <section className="flex min-h-[calc(100vh-82px)] items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl sm:p-10">

            {/* TITLE */}
            <div className="text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
                🚀
              </div>

              <h2 className="mt-6 text-3xl font-black">
                Akkaunt yarating
              </h2>

              <p className="mt-3 text-slate-500">
                Til o‘rganish sayohatingizni bugun boshlang
              </p>

            </div>


            {/* FORM */}
            <form
              onSubmit={handleRegister}
              className="mt-8 space-y-5"
            >

              {/* NAME */}
              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Ism
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ixtiyor"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* EMAIL */}
              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* PASSWORD */}
              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Parol
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Kamida 8 ta belgi"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* CONFIRM PASSWORD */}
              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Parolni tasdiqlang
                </label>

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Parolni qayta kiriting"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                />

              </div>


              {/* REGISTER BUTTON */}
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
              >
                Akkaunt yaratish →
              </button>

            </form>


            {/* GOOGLE */}
            <div className="my-7 flex items-center gap-4">

              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-sm text-slate-400">
                yoki
              </span>

              <div className="h-px flex-1 bg-slate-200" />

            </div>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 font-semibold transition hover:bg-slate-50"
            >
              <span className="text-lg">G</span>
              Google orqali ro‘yxatdan o‘tish
            </button>


            {/* LOGIN LINK */}
            <p className="mt-8 text-center text-sm text-slate-500">

              Akkauntingiz bormi?{" "}

              <Link
                href="/login"
                className="font-bold text-indigo-600 hover:text-indigo-700"
              >
                Kirish
              </Link>

            </p>

          </div>


          <Link
            href="/"
            className="mt-6 block text-center text-sm font-medium text-slate-500 hover:text-indigo-600"
          >
            ← Bosh sahifaga qaytish
          </Link>

        </div>

      </section>

    </main>
  );
}