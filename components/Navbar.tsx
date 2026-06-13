"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-transparent">
      <div className="backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-primary font-semibold text-lg">MRICS Prep</Link>
            <span className="hidden text-sm text-muted md:inline">— APC preparation platform</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="text-slate-700 hover:text-primary">Home</Link>
            <Link href="/dashboard" className="text-slate-700 hover:text-primary">Dashboard</Link>
            <Link href="/competencies" className="text-slate-700 hover:text-primary">Competencies</Link>
            <Link href="/diary" className="text-slate-700 hover:text-primary">Diary</Link>
            <Link href="/submission" className="text-slate-700 hover:text-primary">Submission</Link>
            <Link href="/mock" className="text-slate-700 hover:text-primary">Mock</Link>
            <Link href="/cpd" className="text-slate-700 hover:text-primary">CPD</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/admin" className="btn btn-ghost">Admin</Link>
            <Link href="/login" className="btn btn-primary">Login</Link>
          </div>

          <button
            className="md:hidden rounded p-2 text-slate-700"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col gap-1 p-4 text-sm">
            <Link href="/" className="block py-2">Home</Link>
            <Link href="/dashboard" className="block py-2">Dashboard</Link>
            <Link href="/competencies" className="block py-2">Competencies</Link>
            <Link href="/diary" className="block py-2">Diary Tracker</Link>
            <Link href="/submission" className="block py-2">Submission Builder</Link>
            <Link href="/mock" className="block py-2">Mock Interview</Link>
            <Link href="/cpd" className="block py-2">CPD Tracker</Link>
            <Link href="/login" className="mt-2 inline-block rounded-md border border-slate-200 px-3 py-2 text-center">Login</Link>
          </div>
        </div>
      )}
    </header>
  );
}
