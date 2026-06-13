"use client";

import { useState } from "react";

function WordCount({ text }: { text: string }) {
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  return <div className="text-xs text-slate-500">{words} words</div>;
}

function Section({
  title,
  guidance,
  value,
  onChange,
}: {
  title: string;
  guidance: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [saved, setSaved] = useState(false);
  return (
    <section className="rounded-lg bg-white p-4 shadow">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-slate-600">{guidance}</p>
        </div>
        <div className="ml-4">
          <WordCount text={value} />
        </div>
      </div>

      <div className="mt-3">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          className="w-full rounded border border-slate-200 px-3 py-2 text-sm"
        />
      </div>

            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSaved(true);
                  setTimeout(() => setSaved(false), 2000);
                }}
                className="btn btn-primary"
              >
                Save draft
              </button>
              {saved && <div className="text-sm text-emerald-600">Saved</div>}
            </div>
    </section>
  );
}

export default function SubmissionBuilder() {
  const [summary, setSummary] = useState("");
  const [mandatory, setMandatory] = useState("");
  const [core, setCore] = useState("");
  const [optional, setOptional] = useState("");
  const [caseStudy, setCaseStudy] = useState("");
  const [cpd, setCpd] = useState("");
  const [checklist, setChecklist] = useState({
    pathway: false,
    competencies: false,
    diary: false,
    cpd: false,
    caseStudy: false,
    ethics: false,
    mock: false,
    finalReview: false,
  });

  function toggle(key: keyof typeof checklist) {
    setChecklist((c) => ({ ...c, [key]: !c[key] }));
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Submission Builder</h1>
          <p className="mt-2 text-sm muted">Assemble your final APC submission. Save drafts for each section as you go.</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Section
              title="1. Summary of Experience"
              guidance="Provide a concise summary of your relevant experience and roles."
              value={summary}
              onChange={setSummary}
            />

            <Section
              title="2. Mandatory Competencies"
              guidance="Document evidence and examples for mandatory competencies."
              value={mandatory}
              onChange={setMandatory}
            />

            <Section
              title="3. Core Competencies"
              guidance="Record your core competencies, examples and evidence."
              value={core}
              onChange={setCore}
            />

            <Section
              title="4. Optional Competencies"
              guidance="Optional competencies and supporting evidence."
              value={optional}
              onChange={setOptional}
            />

            <Section
              title="5. Case Study"
              guidance="Prepare your case study: background, role, outcomes and learning."
              value={caseStudy}
              onChange={setCaseStudy}
            />

            <Section
              title="6. CPD Record"
              guidance="Summarise your CPD activities and hours."
              value={cpd}
              onChange={setCpd}
            />

            <Section
              title="7. Final Submission Checklist"
              guidance="Use this to record final checks before submission."
              value={""}
              onChange={() => {}}
            />
          </div>

          <aside className="card">
            <h3 className="text-lg font-semibold">Professional checklist</h3>
            <p className="mt-2 text-sm muted">Complete these items before finalising your submission.</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center justify-between">
                <span>Pathway selected</span>
                <input type="checkbox" checked={checklist.pathway} onChange={() => toggle("pathway")} />
              </li>
              <li className="flex items-center justify-between">
                <span>Competencies selected</span>
                <input type="checkbox" checked={checklist.competencies} onChange={() => toggle("competencies")} />
              </li>
              <li className="flex items-center justify-between">
                <span>Diary completed</span>
                <input type="checkbox" checked={checklist.diary} onChange={() => toggle("diary")} />
              </li>
              <li className="flex items-center justify-between">
                <span>CPD record completed</span>
                <input type="checkbox" checked={checklist.cpd} onChange={() => toggle("cpd")} />
              </li>
              <li className="flex items-center justify-between">
                <span>Case study prepared</span>
                <input type="checkbox" checked={checklist.caseStudy} onChange={() => toggle("caseStudy")} />
              </li>
              <li className="flex items-center justify-between">
                <span>Ethics examples prepared</span>
                <input type="checkbox" checked={checklist.ethics} onChange={() => toggle("ethics")} />
              </li>
              <li className="flex items-center justify-between">
                <span>Mock interview practised</span>
                <input type="checkbox" checked={checklist.mock} onChange={() => toggle("mock")} />
              </li>
              <li className="flex items-center justify-between">
                <span>Final review completed</span>
                <input type="checkbox" checked={checklist.finalReview} onChange={() => toggle("finalReview")} />
              </li>
            </ul>

            <div className="mt-6">
              <button className="w-full btn btn-primary">Export submission (PDF)</button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
