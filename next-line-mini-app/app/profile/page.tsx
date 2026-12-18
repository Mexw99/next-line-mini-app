"use client";

import Image from "next/image";
import Link from "next/link";
import { useLineSession } from "@/lib/use-line-session";

export default function Profile() {
  const { errorMessage, logout, retry, status, profile } = useLineSession({});

  if (status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-lime-50 px-4 py-10">
        <section
          aria-label="กำลังโหลดโปรไฟล์"
          className="w-full max-w-xl animate-pulse rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-950/5"
        >
          <div className="mx-auto size-28 rounded-full bg-emerald-100" />
          <div className="mx-auto mt-6 h-7 w-48 rounded bg-slate-100" />
          <div className="mx-auto mt-3 h-4 w-64 max-w-full rounded bg-slate-100" />
          <div className="mt-8 h-20 rounded-2xl bg-slate-100" />
        </section>
      </main>
    );
  }

  if (status === "error" || status === "unconfigured" || !profile) {
    const message =
      status === "error"
        ? errorMessage || "เกิดข้อผิดพลาดในการโหลดโปรไฟล์"
        : status === "unconfigured"
          ? "ยังไม่ได้ตั้งค่า LINE LIFF"
          : "กรุณาเข้าสู่ระบบ LINE เพื่อดูโปรไฟล์";

    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-lime-50 px-4 py-10">
        <section className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-xl shadow-emerald-950/5">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-[#06C755]">
            !
          </div>
          <h1 className="mt-5 text-xl font-bold text-slate-900">
            ไม่สามารถแสดงโปรไฟล์ได้
          </h1>
          <p className="mt-2 break-words text-sm leading-6 text-slate-500">
            {message}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            {status === "error" && (
              <button
                className="rounded-full bg-[#06C755] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#05B34C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06C755]"
                type="button"
                onClick={retry}
              >
                ลองอีกครั้ง
              </button>
            )}
            {status === "loggedOut" && (
              <Link
                className="rounded-full bg-[#06C755] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#05B34C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06C755]"
                href="/login"
              >
                ไปหน้าเข้าสู่ระบบ
              </Link>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-lime-50 px-4 py-10 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-emerald-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-lime-200/50 blur-3xl"
      />

      <section className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-2xl shadow-emerald-950/10">
        <div className="relative bg-gradient-to-br from-[#06C755] to-[#079447] px-7 pb-20 pt-7 text-white sm:px-9">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              LINE MINI APP
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium ring-1 ring-inset ring-white/20">
              <span className="size-2 rounded-full bg-white" />
              เชื่อมต่อแล้ว
            </span>
          </div>
          <h1 className="mt-8 text-2xl font-bold tracking-tight sm:text-3xl">
            โปรไฟล์ของคุณ
          </h1>
          <p className="mt-2 text-sm text-white/80">
            ข้อมูลบัญชี LINE ที่กำลังใช้งาน
          </p>
          <div
            aria-hidden="true"
            className="absolute -bottom-12 right-8 size-36 rounded-full border border-white/15 sm:right-12"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-20 right-20 size-44 rounded-full border border-white/10 sm:right-24"
          />
        </div>

        <div className="px-6 pb-7 sm:px-9 sm:pb-9">
          <div className="-mt-14 flex flex-col items-center text-center">
            <div className="flex size-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-emerald-100 text-4xl font-bold text-emerald-700 shadow-lg shadow-emerald-950/10">
              {profile.pictureUrl ? (
                <Image
                  src={profile.pictureUrl}
                  alt={`รูปโปรไฟล์ของ ${profile.displayName}`}
                  width={112}
                  height={112}
                  className="size-full object-cover"
                  unoptimized
                />
              ) : (
                <span aria-label="ไม่มีรูปโปรไฟล์">
                  {profile.displayName.trim().charAt(0).toUpperCase() || "?"}
                </span>
              )}
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {profile.displayName}
            </h2>
            <p className="mt-1 text-sm text-slate-500">สมาชิก LINE</p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                LINE User ID
              </p>
              <p className="mt-2 break-all font-mono text-sm text-slate-700">
                {profile.userId}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700/70">
                ข้อความแนะนำตัว
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {profile.statusMessage || "ยังไม่มีข้อความแนะนำตัว"}
              </p>
            </div>
          </div>

          <button
            className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06C755]"
            type="button"
            onClick={() => logout("/")}
          >
            <svg
              aria-hidden="true"
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M18 15l3-3m0 0-3-3m3 3H9"
              />
            </svg>
            ออกจากระบบ
          </button>
        </div>
      </section>
    </main>
  );
}
