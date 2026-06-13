import COMPETENCIES from "./data";

export default function CompetencyLibrary() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-8">
          <h1 className="text-2xl font-bold">Competency library</h1>
          <p className="mt-2 text-sm text-slate-600">Browse competencies, study requirements and practice typical APC questions.</p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIES.map((c) => (
            <article key={c.id} className="card hover:shadow-md">
              <h3 className="text-lg font-semibold">{c.name}</h3>
              <p className="mt-2 text-sm muted">{c.desc}</p>

              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <div className="font-medium">Level 1 — Knowledge</div>
                  <div className="muted">{c.level1}</div>
                </div>
                <div>
                  <div className="font-medium">Level 2 — Experience</div>
                  <div className="muted">{c.level2}</div>
                </div>
                <div>
                  <div className="font-medium">Level 3 — Advice</div>
                  <div className="muted">{c.level3}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="font-medium text-sm">Common APC interview questions</div>
                <ul className="mt-2 list-disc pl-5 text-sm muted">
                  {c.questions.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex justify-end">
                <a href={`/competencies/${c.slug}`} className="btn btn-primary">Study This Competency</a>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
