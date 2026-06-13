"use client";

import { useMemo, useState } from "react";

const BEFORE_SUBMISSION = [
  "Profile completed",
  "Pathway confirmed",
  "Competencies selected correctly",
  "Summary of experience completed",
  "Case study completed",
  "CPD record completed",
  "Diary reviewed",
  "Ethics examples prepared",
];

const BEFORE_INTERVIEW = [
  "RICS Rules of Conduct revised",
  "Ethics decision tree revised",
  "Pathway guide revised",
  "Case study presentation practised",
  "Key project examples prepared",
  "Common questions practised",
  "Professional documents reviewed",
];

const INTERVIEW_DAY = [
  "Stable internet connection",
  "Quiet room",
  "Professional dress",
  "ID document ready",
  "Submission copy ready",
  "Notebook and pen ready",
  "Confidence and positive attitude",
];

export default function FinalChecklistPage() {
  const allItems = [...BEFORE_SUBMISSION, ...BEFORE_INTERVIEW, ...INTERVIEW_DAY];
  const [checked, setChecked] = useState<Record<string, boolean>>(Object.fromEntries(allItems.map((i) => [i, false])));

  function toggle(item: string) {
    setChecked((c) => ({ ...c, [item]: !c[item] }));
  }

  const progress = useMemo(() => {
    const total = allItems.length;
    const done = Object.values(checked).filter(Boolean).length;
    return Math.round((done / total) * 100);
  }, [checked, allItems.length]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Final assessment checklist</h1>
          <p className="mt-2 text-sm muted">Use this checklist to confirm readiness before submission and interview.</p>
        </header>

        <section className="card mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">Overall progress</h2>
              <p className="mt-1 text-sm text-slate-600">Completion across all checklist items</p>
            </div>
            <div className="w-1/3">
              <div className="flex items-center gap-4">
                <div className="w-full">
                  <div className="h-4 w-full rounded-full bg-slate-100">
                    <div className="h-4 rounded-full bg-blue-600" style={{ width: `${progress}%` }} />
                  </div>
                </div>
                <div className="text-sm font-semibold">{progress}%</div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <section className="card">
              <h3 className="text-lg font-semibold">Before submission</h3>
              <p className="mt-2 text-sm muted">Ensure all items below are complete before submitting your APC documents.</p>
              <div className="mt-4 grid gap-2">
                {BEFORE_SUBMISSION.map((item) => (
                  <label key={item} className="flex items-center gap-3">
                    <input type="checkbox" checked={!!checked[item]} onChange={() => toggle(item)} className="h-4 w-4" />
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="card">
              <h3 className="text-lg font-semibold">Before interview</h3>
              <p className="mt-2 text-sm muted">Review and practise these items ahead of your interview.</p>
              <div className="mt-4 grid gap-2">
                {BEFORE_INTERVIEW.map((item) => (
                  <label key={item} className="flex items-center gap-3">
                    <input type="checkbox" checked={!!checked[item]} onChange={() => toggle(item)} className="h-4 w-4" />
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className="card">
              <h3 className="text-lg font-semibold">Interview day checklist</h3>
              <p className="mt-2 text-sm muted">Practical checks to ensure your interview goes smoothly.</p>
              <div className="mt-4 grid gap-2">
                {INTERVIEW_DAY.map((item) => (
                  <label key={item} className="flex items-center gap-3">
                    <input type="checkbox" checked={!!checked[item]} onChange={() => toggle(item)} className="h-4 w-4" />
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <aside className="card">
            <h3 className="text-lg font-semibold">Guidance & actions</h3>
            <p className="mt-2 text-sm muted">Use the checklist to identify gaps. Focus on completing items with the strongest impact on your readiness.</p>
            <div className="mt-4">
              <h4 className="font-semibold">Quick actions</h4>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
                <li>Export a copy of this checklist for your records.</li>
                <li>Schedule mock interviews for practised items.</li>
                <li>Link diary and CPD entries to competencies where needed.</li>
              </ul>
            </div>

            <div className="mt-6">
              <button onClick={() => { Object.keys(checked).forEach((k) => (checked[k] = true)); setTimeout(() => setChecked({ ...checked }), 0); }} className="w-full rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white">Mark all as complete</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
