import Link from "next/link";
import COMPETENCIES from "../data";

interface Props { params: { slug: string } }

export default function CompetencyDetail({ params }: Props) {
  const { slug } = params;
  const comp = COMPETENCIES.find((c) => c.slug === slug);

  if (!comp) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <main className="container">
          <h1 className="text-2xl font-semibold">Competency not found</h1>
          <p className="mt-2 text-sm muted">The competency you requested was not found.</p>
          <div className="mt-4">
            <Link href="/competencies" className="btn btn-ghost">Back to library</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 text-slate-900">
      <main className="container">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">{comp.name}</h1>
          <p className="mt-2 text-sm muted">{comp.desc}</p>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="col-span-2 card">
            <div>
              <h2 className="text-lg font-semibold">Level 1 — Knowledge</h2>
              <p className="mt-2 muted">{comp.level1}</p>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold">Level 2 — Experience</h2>
              <p className="mt-2 muted">{comp.level2}</p>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold">Level 3 — Advice</h2>
              <p className="mt-2 muted">{comp.level3}</p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Common APC interview questions</h3>
              <ul className="mt-3 list-disc pl-5 muted text-sm">
                {comp.questions.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold">Model answer hints</h3>
              <ul className="mt-3 list-disc pl-5 muted text-sm">
                {comp.hints?.map((h: string, i: number) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          </article>

          <aside className="card">
            <h3 className="text-lg font-semibold">Quick actions</h3>
            <p className="mt-2 text-sm muted">Add to study plan or start practice questions for this competency.</p>
            <div className="mt-4 grid gap-2">
              <button className="btn btn-primary">Add to my study plan</button>
              <Link href="/mock" className="btn btn-ghost">Start practice</Link>
              <Link href="/competencies" className="btn btn-ghost">Back to library</Link>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
