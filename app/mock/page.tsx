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
  "Contract Practice",
  "Ethics, Rules of Conduct and Professionalism",
  "Procurement and Tendering",
  "Quantification and Costing",
  "Commercial Management",
];

const QUESTION_TYPES = ["Scenario", "Technical", "Behavioural"];

const SAMPLE_QUESTIONS = [
  {
    id: "q1",
    pathway: "Quantity Surveying and Construction",
    competency: "Contract Practice",
    level: "Level 2",
    difficulty: "Medium",
    type: "Scenario",
    question: "A contractor has submitted a claim for an extension of time citing multiple site delays. Explain how you would assess and respond to the claim.",
    followUps: [
      "What contractual clauses would you check first?",
      "How would you collect evidence to support or refute the claim?",
    ],
    model: {
      situation: "Contractor claims delay due to unforeseen site conditions.",
      task: "Assess validity of claim and advise client on entitlement and mitigation.",
      action: "Review contract, collate notices, compare programme, obtain site records and quantify prolongation.",
      result: "Determined partial entitlement; negotiated adjustment avoiding formal dispute.",
      rics: "Demonstrates contract administration, record keeping and client-focused advice aligned with RICS competency.",
    },
  },

  {
    id: "q2",
    pathway: "Commercial Management",
    competency: "Commercial Management",
    level: "Level 3",
    difficulty: "Hard",
    type: "Behavioural",
    question: "Describe a time you made a commercial recommendation that reduced client risk. What was your approach and outcome?",
    followUps: ["How did you quantify the risk?", "What alternatives did you consider?"],
    model: {
      situation: "Client faced escalating costs on a redevelopment.",
      task: "Recommend strategy to mitigate financial exposure.",
      action: "Developed risk register, proposed contract variation and staged payments, negotiated guarantees.",
      result: "Reduced projected overrun by 40% and secured client position.",
      rics: "Shows commercial judgement, risk management and client advisory competence.",
    },
  },

  {
    id: "q3",
    pathway: "Project Management",
    competency: "Procurement and Tendering",
    level: "Level 2",
    difficulty: "Medium",
    type: "Technical",
    question: "Explain how you would evaluate tenders to ensure best value for a client on a complex refurbishment project.",
    followUps: ["What scoring criteria would you use?", "How do you assess contractor capability?"],
    model: {
      situation: "Tender stage for complex refurbishment with specialist subcontractors.",
      task: "Evaluate bids for value, capability and programme alignment.",
      action: "Set weighted criteria, evaluate bids against metrics, request clarifications and verify references.",
      result: "Selected a bidder with balanced cost and capability; reduced risk of programme slippage.",
      rics: "Demonstrates procurement knowledge and objective tender evaluation in line with RICS guidance.",
    },
  },

  {
    id: "q4",
    pathway: "Quantity Surveying and Construction",
    competency: "Quantification and Costing",
    level: "Level 1",
    difficulty: "Easy",
    type: "Technical",
    question: "Briefly explain the purpose of a bill of quantities and how it supports procurement.",
    followUps: ["What are the key elements of a BOQ?"],
    model: {
      situation: "Preparing procurement documents.",
      task: "Explain BOQ purpose to a junior colleague.",
      action: "Describe measurement, pricing and enabling like-for-like comparison.",
      result: "Clear procurement and consistent pricing across bidders.",
      rics: "Shows foundational knowledge in quantification relevant to APC Level 1.",
    },
  },
];

export default function MockInterview() {
  const [pathway, setPathway] = useState<string>(PATHWAYS[0]);
  const [competency, setCompetency] = useState<string>(COMPETENCIES[0]);
  const [level, setLevel] = useState<string>("Any");
  const [qtype, setQtype] = useState<string>("Any");
  const [answer, setAnswer] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [practised, setPractised] = useState<Record<string, boolean>>({});
  const [index, setIndex] = useState(0);

  const filtered = useMemo(() => {
    return SAMPLE_QUESTIONS.filter((q) => {
      if (pathway && q.pathway !== pathway) return false;
      if (competency && q.competency !== competency) return false;
      if (level !== "Any" && q.level !== level) return false;
      if (qtype !== "Any" && q.type !== qtype) return false;
      return true;
    });
  }, [pathway, competency, level, qtype]);

  const current = filtered.length > 0 ? filtered[index % filtered.length] : null;

  function nextQuestion() {
    setShowModel(false);
    setAnswer("");
    setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
  }

  function markPractised(id: string) {
    setPractised((p) => ({ ...p, [id]: true }));
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container mx-auto px-4">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Mock interview practice</h1>
          <p className="mt-2 text-sm text-slate-600">Filter questions and practise answers using STAR + RICS guidance.</p>
        </header>

        <section className="card mb-6">
          <h3 className="font-semibold">Filters</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <select value={pathway} onChange={(e) => setPathway(e.target.value)} className="rounded border border-slate-200 px-3 py-2">
              {PATHWAYS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>

            <select value={competency} onChange={(e) => setCompetency(e.target.value)} className="rounded border border-slate-200 px-3 py-2">
              {COMPETENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>

            <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded border border-slate-200 px-3 py-2">
              <option>Any</option>
              <option>Level 1</option>
              <option>Level 2</option>
              <option>Level 3</option>
            </select>

            <select value={qtype} onChange={(e) => setQtype(e.target.value)} className="rounded border border-slate-200 px-3 py-2">
              <option>Any</option>
              {QUESTION_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <section className="card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm text-slate-500">{current ? current.difficulty : "-"} • {current ? current.type : "-"}</div>
                  <h2 className="mt-2 text-xl font-semibold">{current ? current.question : "No matching questions"}</h2>
                  <div className="mt-2 text-sm text-slate-600">Competency: {current ? current.competency : "-"} • APC level: {current ? current.level : "-"}</div>
                </div>
                <div className="text-sm text-slate-500">{current && practised[current.id] ? "Practised" : "Not practised"}</div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium">Your answer</label>
                <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={6} className="mt-2 w-full rounded border border-slate-200 px-3 py-2" placeholder="Type your answer here using STAR structure..." />
              </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="#" onClick={(e) => { e.preventDefault(); setShowModel((s) => !s); }} className="btn" style={{ backgroundColor: 'var(--primary)', color: '#fff' }}>Show Model Answer</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); if (current) markPractised(current.id); }} className="btn" style={{ backgroundColor: 'var(--accent)', color: '#000' }}>Mark as Practised</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); nextQuestion(); }} className="btn btn-primary">Next Question</a>
                </div>
            </section>

            {current && (
              <section className="rounded-lg bg-white p-6 shadow">
                <h3 className="font-semibold">Follow-up questions</h3>
                <ul className="mt-3 list-disc pl-5 text-sm text-slate-600">
                  {current.followUps.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </section>
            )}
          </div>

          <aside className="card">
            <h3 className="text-lg font-semibold">Model answer guidance (STAR + RICS)</h3>
            {showModel && current ? (
              <div className="mt-3 text-sm text-slate-700">
                <div className="font-medium">Situation</div>
                <div className="mt-1 text-slate-600">{current.model.situation}</div>

                <div className="mt-2 font-medium">Task</div>
                <div className="mt-1 text-slate-600">{current.model.task}</div>

                <div className="mt-2 font-medium">Action</div>
                <div className="mt-1 text-slate-600">{current.model.action}</div>

                <div className="mt-2 font-medium">Result</div>
                <div className="mt-1 text-slate-600">{current.model.result}</div>

                <div className="mt-2 font-medium">RICS relevance</div>
                <div className="mt-1 text-slate-600">{current.model.rics}</div>
              </div>
            ) : (
              <div className="mt-3 text-sm text-slate-600">Show model answer to view structured guidance for the current question.</div>
            )}

            <div className="mt-6">
              <h4 className="font-semibold">Interview tips</h4>
              <ul className="mt-3 list-disc pl-5 text-sm text-slate-600">
                <li>Be specific — use clear project examples.</li>
                <li>Use real project examples and dates.</li>
                <li>Mention your role and responsibilities.</li>
                <li>Refer to RICS standards and guidance where relevant.</li>
                <li>Explain the outcome and lessons learned.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
