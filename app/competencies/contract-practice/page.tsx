"use client";

import { useState } from "react";

export default function ContractPracticeStudy() {
  const [added, setAdded] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Contract Practice</h1>
          <p className="mt-2 text-sm muted">An RICS-style explanation and study guide for the Contract Practice competency.</p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="col-span-2 card">
            <h2 className="text-xl font-semibold">RICS-style explanation</h2>
            <p className="mt-3 muted">Contract Practice covers understanding standard contract forms, contract administration, claims, risk allocation and dispute management. Candidates should demonstrate knowledge of relevant contract clauses, practical experience administering contracts on projects, and the ability to advise clients on contractual matters.</p>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Level 1 — What the candidate must know</h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
                <li>Familiarity with common contract forms (e.g. NEC, JCT, FIDIC).</li>
                <li>Basic principles of obligations, defects, variations and extensions of time.</li>
                <li>Key contract administration processes and records.</li>
              </ul>

              <div className="mt-3">
                <h4 className="font-medium">Key technical knowledge</h4>
                <p className="mt-1 text-sm text-slate-600">Documents that form the contract, notice requirements, payment mechanisms, defect liability and practical completion definitions.</p>
              </div>

              <div className="mt-3">
                <h4 className="font-medium">Example questions</h4>
                <ul className="mt-1 list-disc pl-5 text-sm text-slate-600">
                  <li>What are the primary differences between NEC and JCT in claims handling?</li>
                  <li>Explain the notice requirements for variations under a standard contract.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Level 2 — What experience the candidate should demonstrate</h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
                <li>Administering contracts on live projects, issuing notices and managing variations.</li>
                <li>Preparing interim valuations and certifying payments.</li>
                <li>Managing contractor defaults, extensions of time and associated claims.</li>
              </ul>

              <div className="mt-3">
                <h4 className="font-medium">Example workplace situations</h4>
                <p className="mt-1 text-sm text-slate-600">Handling a major variation request, responding to a contractor&apos;s claim for delay, or preparing a termination notice in accordance with contract provisions.</p>
              </div>

              <div className="mt-3">
                <h4 className="font-medium">Example answer structure</h4>
                <p className="mt-1 text-sm text-slate-600">Describe the context, the contractual clauses relied upon, steps taken to mitigate impact, records produced, and the outcome including lessons learned.</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Level 3 — How to give advice & show professional judgement</h3>
              <p className="mt-2 text-sm text-slate-600">Provide clear, balanced advice considering contractual obligations, commercial implications and risk to the client. Demonstrate senior-level judgement by recommending pragmatic solutions that protect client interests while enabling project delivery.</p>

              <div className="mt-3">
                <h4 className="font-medium">How to show professional judgement</h4>
                <ul className="mt-1 list-disc pl-5 text-sm text-slate-600">
                  <li>Weigh contractual entitlements against commercial outcomes.</li>
                  <li>Choose dispute avoidance or mitigation approaches where appropriate.</li>
                </ul>
              </div>

              <div className="mt-3">
                <h4 className="font-medium">Example senior-level scenario questions</h4>
                <ul className="mt-1 list-disc pl-5 text-sm text-slate-600">
                  <li>How would you advise a client where a contractor claims prolonged delay and seeks an extension with significant cost implications?</li>
                  <li>When would termination be justified and how would you manage the contractual consequences?</li>
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Common APC interview questions</h3>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
                <li>Describe a contract dispute you were involved in and how it was resolved.</li>
                  <li>Explain how you would assess a contractor&apos;s claim for prolongation.</li>
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Model answer structure</h3>
              <p className="mt-2 text-sm text-slate-600">Use STAR + RICS relevance to structure answers:</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-slate-600">
                <li><strong>Situation:</strong> Describe the project context.</li>
                <li><strong>Task:</strong> Explain the contractual/technical task you faced.</li>
                <li><strong>Action:</strong> What you did, including contractual steps and communication.</li>
                <li><strong>Result:</strong> Outcome and measures of success.</li>
                <li><strong>RICS relevance:</strong> How this demonstrates competency against RICS requirements.</li>
              </ul>
            </div>
          </article>

          <aside className="card">
            <h3 className="text-lg font-semibold">Quick actions</h3>
            <p className="mt-2 text-sm muted">Use these shortcuts to add this competency to your study plan or start practice questions.</p>

            <div className="mt-4 flex flex-col gap-3">
              <button
                onClick={() => setAdded(true)}
                className="btn btn-primary"
              >
                Add this competency to my study plan
              </button>

              <button className="btn btn-ghost">Start practice questions</button>
            </div>

            {added && <div className="mt-4 rounded border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">Added to your study plan</div>}
          </aside>
        </section>
      </main>
    </div>
  );
}
