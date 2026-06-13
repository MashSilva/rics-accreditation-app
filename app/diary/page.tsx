"use client";

import { useMemo, useState } from "react";

const PATHWAYS = [
  "Quantity Surveying and Construction",
  "Commercial Management",
  "Project Management",
  "Building Surveying",
  "Valuation",
  "Planning and Development",
];

const COMPETENCIES = [
  "Ethics, Rules of Conduct and Professionalism",
  "Client Care",
  "Communication and Negotiation",
  "Health and Safety",
  "Contract Practice",
  "Design Economics and Cost Planning",
  "Procurement and Tendering",
  "Project Financial Control and Reporting",
  "Quantification and Costing",
  "Commercial Management",
  "Conflict Avoidance, Management and Dispute Resolution",
];

type Entry = {
  id: string;
  date: string;
  project: string;
  employer: string;
  pathway: string;
  competency: string;
  level: string;
  task: string;
  role: string;
  learned: string;
  evidence: string;
  reflection: string;
  status: string;
};

const SAMPLE: Entry[] = [
  {
    id: "1",
    date: "2026-06-01",
    project: "City Centre Redevelopment",
    employer: "Acme LLP",
    pathway: PATHWAYS[0],
    competency: "Contract Practice",
    level: "Level 2",
    task: "Administered variation instruction",
    role: "Project QS",
    learned: "Importance of contemporaneous notices",
    evidence: "Variation instruction email",
    reflection: "Need clearer record templates",
    status: "Saved",
  },
  {
    id: "2",
    date: "2026-05-15",
    project: "Riverside Apartments",
    employer: "BuildCo",
    pathway: PATHWAYS[2],
    competency: "Health and Safety",
    level: "Level 1",
    task: "Completed site H&S inspection",
    role: "Site observer",
    learned: "Identified housekeeping improvements",
    evidence: "Inspection checklist.pdf",
    reflection: "Raise toolbox talk topics",
    status: "Saved",
  },
];

export default function DiaryPage() {
  const [entries, setEntries] = useState<Entry[]>(SAMPLE);

  const [form, setForm] = useState<Partial<Entry>>({
    date: "",
    project: "",
    employer: "",
    pathway: PATHWAYS[0],
    competency: COMPETENCIES[0],
    level: "Level 1",
    task: "",
    role: "",
    learned: "",
    evidence: "",
    reflection: "",
  });

  function update<K extends keyof Entry>(key: K, value: Entry[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function saveEntry(e: React.FormEvent) {
    e.preventDefault();
    const id = String(Date.now());
    const newEntry: Entry = {
      id,
      date: form.date || new Date().toISOString().slice(0, 10),
      project: form.project || "(untitled)",
      employer: form.employer || "",
      pathway: (form.pathway as string) || PATHWAYS[0],
      competency: (form.competency as string) || COMPETENCIES[0],
      level: (form.level as string) || "Level 1",
      task: form.task || "",
      role: form.role || "",
      learned: form.learned || "",
      evidence: form.evidence || "",
      reflection: form.reflection || "",
      status: "Saved",
    };
    setEntries((s) => [newEntry, ...s]);
    setForm({
      date: "",
      project: "",
      employer: "",
      pathway: PATHWAYS[0],
      competency: COMPETENCIES[0],
      level: "Level 1",
      task: "",
      role: "",
      learned: "",
      evidence: "",
      reflection: "",
    });
  }

  const summary = useMemo(() => {
    const total = entries.length;
    const l1 = entries.filter((e) => e.level === "Level 1").length;
    const l2 = entries.filter((e) => e.level === "Level 2").length;
    const l3 = entries.filter((e) => e.level === "Level 3").length;
    const competencies = Array.from(new Set(entries.map((e) => e.competency))).length;
    return { total, l1, l2, l3, competencies };
  }, [entries]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">APC Diary Tracker</h1>
          <p className="mt-2 text-sm muted">Log experience, attach evidence and reflect on learning for your APC.</p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={saveEntry} className="col-span-2 card">
            <h2 className="text-lg font-semibold">New diary entry</h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <div className="text-sm font-medium">Date</div>
                <input type="date" value={form.date || ""} onChange={(e) => update("date", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
              </label>

              <label className="block">
                <div className="text-sm font-medium">Project name</div>
                <input value={form.project || ""} onChange={(e) => update("project", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="Project name" />
              </label>

              <label className="block">
                <div className="text-sm font-medium">Employer / company</div>
                <input value={form.employer || ""} onChange={(e) => update("employer", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="Employer" />
              </label>

              <label className="block">
                <div className="text-sm font-medium">RICS pathway</div>
                <select value={form.pathway} onChange={(e) => update("pathway", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2">
                  {PATHWAYS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </label>

              <label className="block">
                <div className="text-sm font-medium">Competency</div>
                <select value={form.competency} onChange={(e) => update("competency", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2">
                  {COMPETENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>

              <label className="block">
                <div className="text-sm font-medium">Competency level</div>
                <select value={form.level} onChange={(e) => update("level", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2">
                  <option>Level 1</option>
                  <option>Level 2</option>
                  <option>Level 3</option>
                </select>
              </label>
            </div>

            <div className="mt-4">
              <label className="block">
                <div className="text-sm font-medium">Task description</div>
                <textarea value={form.task} onChange={(e) => update("task", e.target.value)} rows={3} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
              </label>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <div className="text-sm font-medium">My role and responsibility</div>
                <input value={form.role} onChange={(e) => update("role", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
              </label>

              <label className="block">
                <div className="text-sm font-medium">What I learned</div>
                <input value={form.learned} onChange={(e) => update("learned", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
              </label>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <div className="text-sm font-medium">Evidence or reference</div>
                <input value={form.evidence} onChange={(e) => update("evidence", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="File name or link" />
              </label>

              <label className="block">
                <div className="text-sm font-medium">Reflection</div>
                <input value={form.reflection} onChange={(e) => update("reflection", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
              </label>
            </div>

            <div className="mt-6">
              <button type="submit" className="btn btn-primary">Save diary entry</button>
            </div>
          </form>

          <aside className="card">
            <h3 className="text-lg font-semibold">Progress summary</h3>
            <div className="mt-4 grid gap-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Total diary entries</div>
                <div className="font-semibold">{summary.total}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Level 1 entries</div>
                <div className="font-semibold">{summary.l1}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Level 2 entries</div>
                <div className="font-semibold">{summary.l2}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Level 3 entries</div>
                <div className="font-semibold">{summary.l3}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Competencies covered</div>
                <div className="font-semibold">{summary.competencies}</div>
              </div>
            </div>
          </aside>
        </section>

        {/* Sample entries table */}
        <section className="mt-8 card">
          <h2 className="text-lg font-semibold">Diary entries</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-600">
                <tr>
                  <th className="whitespace-nowrap px-3 py-2 text-left">Date</th>
                  <th className="whitespace-nowrap px-3 py-2 text-left">Project</th>
                  <th className="whitespace-nowrap px-3 py-2 text-left">Competency</th>
                  <th className="whitespace-nowrap px-3 py-2 text-left">Level</th>
                  <th className="whitespace-nowrap px-3 py-2 text-left">Short description</th>
                  <th className="whitespace-nowrap px-3 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((en) => (
                  <tr key={en.id} className="border-t">
                    <td className="px-3 py-2">{en.date}</td>
                    <td className="px-3 py-2">{en.project}</td>
                    <td className="px-3 py-2">{en.competency}</td>
                    <td className="px-3 py-2">{en.level}</td>
                    <td className="px-3 py-2">{en.task}</td>
                    <td className="px-3 py-2">{en.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
