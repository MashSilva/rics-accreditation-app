"use client";

import { useMemo, useState } from "react";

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

type CPDEntry = {
  id: string;
  date: string;
  title: string;
  type: "Formal" | "Informal";
  hours: number;
  outcome: string;
  competency: string;
  evidence: string;
  status: string;
};

const SAMPLE: CPDEntry[] = [
  {
    id: "1",
    date: "2026-05-20",
    title: "RICS Ethics Webinar",
    type: "Formal",
    hours: 2,
    outcome: "Understanding ethics case studies",
    competency: "Ethics, Rules of Conduct and Professionalism",
    evidence: "certificate.pdf",
    status: "Saved",
  },
  {
    id: "2",
    date: "2026-04-10",
    title: "Site visit learning",
    type: "Informal",
    hours: 1.5,
    outcome: "Observed safety controls",
    competency: "Health and Safety",
    evidence: "notes.txt",
    status: "Saved",
  },
];

export default function CpdPage() {
  const [entries, setEntries] = useState<CPDEntry[]>(SAMPLE);
  const [form, setForm] = useState<Partial<CPDEntry>>({
    date: "",
    title: "",
    type: "Formal",
    hours: 1,
    outcome: "",
    competency: COMPETENCIES[0],
    evidence: "",
  });

  function update<K extends keyof CPDEntry>(key: K, value: CPDEntry[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    const id = String(Date.now());
    const entry: CPDEntry = {
      id,
      date: form.date || new Date().toISOString().slice(0, 10),
      title: form.title || "(untitled)",
      type: (form.type as "Formal" | "Informal") || "Formal",
      hours: Number(form.hours) || 0,
      outcome: form.outcome || "",
      competency: (form.competency as string) || COMPETENCIES[0],
      evidence: form.evidence || "",
      status: "Saved",
    };
    setEntries((s) => [entry, ...s]);
    setForm({ date: "", title: "", type: "Formal", hours: 1, outcome: "", competency: COMPETENCIES[0], evidence: "" });
  }

  const summary = useMemo(() => {
    const total = entries.reduce((a, b) => a + b.hours, 0);
    const formal = entries.filter((e) => e.type === "Formal").reduce((a, b) => a + b.hours, 0);
    const informal = entries.filter((e) => e.type === "Informal").reduce((a, b) => a + b.hours, 0);
    const ethics = entries.filter((e) => e.competency === "Ethics, Rules of Conduct and Professionalism").reduce((a, b) => a + b.hours, 0) > 0;
    return { total, formal, informal, ethics };
  }, [entries]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">CPD Tracker</h1>
          <p className="mt-2 text-sm muted">Log your CPD activities and keep records linked to competencies.</p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="col-span-2 card">
            <h2 className="text-lg font-semibold">Add CPD entry</h2>
            <form onSubmit={save} className="mt-4 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <div className="text-sm font-medium">Date</div>
                  <input type="date" value={form.date || ""} onChange={(e) => update("date", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
                </label>
                <label className="block">
                  <div className="text-sm font-medium">CPD title</div>
                  <input value={form.title || ""} onChange={(e) => update("title", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="e.g. Ethics webinar" />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="block">
                  <div className="text-sm font-medium">CPD type</div>
                  <select value={form.type} onChange={(e) => update("type", e.target.value as CPDEntry["type"])} className="mt-1 w-full rounded border border-slate-200 px-3 py-2">
                    <option>Formal</option>
                    <option>Informal</option>
                  </select>
                </label>

                <label className="block">
                  <div className="text-sm font-medium">Number of hours</div>
                  <input type="number" step="0.25" value={form.hours ?? 0} onChange={(e) => update("hours", Number(e.target.value) as CPDEntry["hours"])} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
                </label>

                <label className="block">
                  <div className="text-sm font-medium">Related competency</div>
                  <select value={form.competency} onChange={(e) => update("competency", e.target.value as CPDEntry["competency"])} className="mt-1 w-full rounded border border-slate-200 px-3 py-2">
                    {COMPETENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
              </div>

              <div>
                <label className="block">
                  <div className="text-sm font-medium">Learning outcome</div>
                  <textarea value={form.outcome || ""} onChange={(e) => update("outcome", e.target.value)} rows={3} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" />
                </label>
              </div>

              <div>
                <label className="block">
                  <div className="text-sm font-medium">Evidence / reference</div>
                  <input value={form.evidence || ""} onChange={(e) => update("evidence", e.target.value)} className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="file name or link" />
                </label>
              </div>

              <div>
                <button type="submit" className="btn btn-primary">Save CPD</button>
              </div>
            </form>
          </div>

          <aside className="card">
            <h3 className="text-lg font-semibold">CPD summary</h3>
            <div className="mt-4 grid gap-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Total CPD hours</div>
                <div className="font-semibold">{summary.total}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Formal CPD hours</div>
                <div className="font-semibold">{summary.formal}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Informal CPD hours</div>
                <div className="font-semibold">{summary.informal}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-600">Ethics CPD completed</div>
                <div className="font-semibold">{summary.ethics ? "Yes" : "No"}</div>
              </div>
            </div>

            <div className="mt-6 rounded border-l-4 border-blue-500 bg-blue-50 p-3 text-sm text-slate-700">
              Remember to keep CPD relevant, reflective, and linked to professional development.
            </div>
          </aside>
        </section>

        <section className="mt-8 card">
          <h2 className="text-lg font-semibold">CPD records</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-600">
                <tr>
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Title</th>
                  <th className="px-3 py-2 text-left">Type</th>
                  <th className="px-3 py-2 text-left">Hours</th>
                  <th className="px-3 py-2 text-left">Competency</th>
                  <th className="px-3 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((e) => (
                  <tr key={e.id} className="border-t">
                    <td className="px-3 py-2">{e.date}</td>
                    <td className="px-3 py-2">{e.title}</td>
                    <td className="px-3 py-2">{e.type}</td>
                    <td className="px-3 py-2">{e.hours}</td>
                    <td className="px-3 py-2">{e.competency}</td>
                    <td className="px-3 py-2">{e.status}</td>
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
