"use client";

import { useState } from "react";

const PATHWAYS = [
  "Quantity Surveying and Construction",
  "Commercial Management",
  "Project Management",
  "Building Surveying",
  "Valuation",
  "Planning and Development",
];

const ROUTES = [
  "Structured Training",
  "Preliminary Review",
  "Senior Professional Assessment",
  "Specialist Assessment",
];

const COMPETENCIES = [
  "Ethics, Rules of Conduct and Professionalism",
  "Client Care",
  "Communication and Negotiation",
  "Health and Safety",
  "Accounting Principles and Procedures",
  "Business Planning",
  "Conflict Avoidance, Management and Dispute Resolution",
  "Contract Practice",
  "Design Economics and Cost Planning",
  "Procurement and Tendering",
  "Project Financial Control and Reporting",
  "Quantification and Costing",
  "Commercial Management",
];

export default function ProfileSetup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [pathway, setPathway] = useState(PATHWAYS[0]);
  const [route, setRoute] = useState(ROUTES[0]);
  const [targetDate, setTargetDate] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  function toggleCompetency(name: string) {
    setSelected((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Frontend-only: show a simple saved state. Integration comes later.
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    console.log({ fullName, email, pathway, route, targetDate, selected });
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold">Profile setup</h1>
          <p className="mt-2 text-sm muted">Create your candidate profile — this helps tailor your pathway and competencies.</p>

          <form onSubmit={onSubmit} className="mt-6 space-y-6 card">
            <div>
              <label className="mb-1 block text-sm font-medium">Full name</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                placeholder="e.g. Jane Doe"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                placeholder="you@company.com"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">RICS pathway</label>
                <select
                  value={pathway}
                  onChange={(e) => setPathway(e.target.value)}
                  className="w-full rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                >
                  {PATHWAYS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Assessment route</label>
                <select
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                  className="w-full rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                >
                  {ROUTES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Final assessment target date</label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full rounded border border-slate-200 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <fieldset className="rounded border border-slate-200 bg-white p-4">
              <legend className="px-1 text-sm font-medium">Selected competencies</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {COMPETENCIES.map((c) => (
                  <label key={c} className="flex items-start gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selected.includes(c)}
                      onChange={() => toggleCompetency(c)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600"
                    />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex items-center gap-3">
              <button type="submit" className="btn btn-primary">Save profile</button>
              {saved && <div className="text-sm text-emerald-600">Profile saved</div>}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
