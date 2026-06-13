"use client";

import { useMemo, useState } from "react";

type CompRow = {
  name: string;
  required: string;
  confidence: number; // 0-100
  evidence: "None" | "Partial" | "Complete";
  practice: "Not Practised" | "Practised" | "Scheduled";
};

const SAMPLE_COMP: CompRow[] = [
  { name: "Contract Practice", required: "Level 2", confidence: 55, evidence: "Partial", practice: "Not Practised" },
  { name: "Ethics, Rules of Conduct and Professionalism", required: "Level 1", confidence: 70, evidence: "Complete", practice: "Practised" },
  { name: "Procurement and Tendering", required: "Level 2", confidence: 40, evidence: "Partial", practice: "Not Practised" },
  { name: "Quantification and Costing", required: "Level 1", confidence: 65, evidence: "Partial", practice: "Scheduled" },
  { name: "Commercial Management", required: "Level 3", confidence: 35, evidence: "None", practice: "Not Practised" },
];

export default function ProgressPage() {
  const [comps] = useState<CompRow[]>(SAMPLE_COMP);

  const summary = useMemo(() => {
    // compute simple aggregates
    const readiness = Math.round(comps.reduce((a, c) => a + c.confidence, 0) / (comps.length || 1));
    const mandatory = Math.round(
      (comps.filter((c) => c.required.includes("Level")).length / comps.length) * 100
    );
    const core = Math.round(comps.reduce((a, c) => a + c.confidence, 0) / (comps.length || 1));
    const optional = Math.max(0, 100 - core);
    const diary = 60; // placeholder
    const cpd = 45; // placeholder
    const caseStudy = 30; // placeholder
    const mock = Math.round((comps.filter((c) => c.practice === "Practised").length / comps.length) * 100);
    const ethics = comps.find((c) => c.name.includes("Ethics"))?.confidence ?? 0;
    return { readiness, mandatory, core, optional, diary, cpd, caseStudy, mock, ethics };
  }, [comps]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">APC Progress Tracker</h1>
          <p className="mt-2 text-sm muted">Overview of your preparation status and recommended focus areas.</p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-sm muted">Overall APC readiness</div>
                  <div className="mt-2 text-3xl font-bold">{summary.readiness}%</div>
                </div>
                <div className="w-full md:w-1/2">
                  <div className="h-4 w-full rounded-full bg-slate-100">
                    <div className="h-4 rounded-full bg-primary" style={{ width: `${summary.readiness}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold">Progress bars</h3>
              <div className="mt-4 space-y-4 text-sm muted">
                <div>
                  <div className="flex items-center justify-between"><div>Mandatory competencies</div><div>{summary.mandatory}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-blue-600" style={{ width: `${summary.mandatory}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Core competencies</div><div>{summary.core}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-emerald-500" style={{ width: `${summary.core}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Optional competencies</div><div>{summary.optional}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-indigo-500" style={{ width: `${summary.optional}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Diary completion</div><div>{summary.diary}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-yellow-500" style={{ width: `${summary.diary}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>CPD completion</div><div>{summary.cpd}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-pink-500" style={{ width: `${summary.cpd}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Case study completion</div><div>{summary.caseStudy}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-cyan-500" style={{ width: `${summary.caseStudy}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Mock interview practice</div><div>{summary.mock}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-violet-500" style={{ width: `${summary.mock}%` }} /></div>
                </div>

                <div>
                  <div className="flex items-center justify-between"><div>Ethics preparation</div><div>{summary.ethics}%</div></div>
                  <div className="mt-2 h-3 w-full rounded-full bg-slate-100"><div className="h-3 rounded-full bg-blue-400" style={{ width: `${summary.ethics}%` }} /></div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold">Competency coverage</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-slate-600">
                    <tr>
                      <th className="px-3 py-2 text-left">Competency</th>
                      <th className="px-3 py-2 text-left">Required level</th>
                      <th className="px-3 py-2 text-left">Confidence</th>
                      <th className="px-3 py-2 text-left">Evidence</th>
                      <th className="px-3 py-2 text-left">Interview practice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comps.map((c) => (
                      <tr key={c.name} className="border-t">
                        <td className="px-3 py-2">{c.name}</td>
                        <td className="px-3 py-2">{c.required}</td>
                        <td className="px-3 py-2">{c.confidence}%</td>
                        <td className="px-3 py-2">{c.evidence}</td>
                        <td className="px-3 py-2">{c.practice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="rounded-lg bg-white p-6 shadow">
            <h3 className="text-lg font-semibold">Weak area recommendations</h3>
            <ul className="mt-4 list-disc pl-5 text-sm text-slate-600">
              <li>Add more Level 2 examples for competencies with low confidence.</li>
              <li>Improve Level 3 advice examples to demonstrate senior judgement.</li>
              <li>Practise more ethics questions and link responses to RICS standards.</li>
              <li>Complete CPD reflections to strengthen evidence records.</li>
            </ul>

            <div className="mt-6">
              <a href="/dashboard" className="btn btn-primary">Back to dashboard</a>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
