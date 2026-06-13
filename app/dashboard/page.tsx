import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <main className="container py-10">
        {/* Welcome */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, Candidate</h1>
            <p className="mt-1 text-sm text-slate-600">Your personalised MRICS APC dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white">Add diary entry</button>
            <button className="rounded border px-4 py-2 text-sm">Settings</button>
          </div>
        </div>

        {/* Progress summary cards */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm muted">APC Readiness</div>
                <div className="mt-1 text-2xl font-semibold">54%</div>
              </div>
              <div className="text-sm muted">Target: 80%</div>
            </div>
          </div>

          <div className="card">
            <div>
              <div className="text-sm muted">Diary Entries</div>
              <div className="mt-1 text-2xl font-semibold">12</div>
            </div>
          </div>

          <div className="card">
            <div>
              <div className="text-sm muted">Competencies Covered</div>
              <div className="mt-1 text-2xl font-semibold">7 / 20</div>
            </div>
          </div>

          <div className="card">
            <div>
              <div className="text-sm muted">Interview Practice Score</div>
              <div className="mt-1 text-2xl font-semibold">68%</div>
            </div>
          </div>
        </section>

        {/* Main dashboard cards */}
        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card">
            <h3 className="font-semibold">My Pathway</h3>
            <p className="mt-2 text-sm muted">Overview of your selected RICS pathway and module progress.</p>
              <div className="mt-4">
                <Link href="/profile" className="btn btn-primary">View pathway</Link>
              </div>
          </div>

          <div className="card">
            <h3 className="font-semibold">My Competencies</h3>
            <p className="mt-2 text-sm muted">Track competency evidence and completion status.</p>
              <div className="mt-4">
                <Link href="/competencies" className="btn btn-primary">Manage competencies</Link>
              </div>
          </div>

          <div className="card">
            <h3 className="font-semibold">Diary Tracker</h3>
            <p className="mt-2 text-sm muted">Log work activities, attach evidence and reflect.</p>
              <div className="mt-4">
                <Link href="/diary" className="btn btn-primary">Open diary</Link>
              </div>
          </div>

          <div className="card">
            <h3 className="font-semibold">Submission Builder</h3>
            <p className="mt-2 text-sm muted">Compile your final submission with templates and checks.</p>
              <div className="mt-4">
                <Link href="/submission" className="btn btn-primary">Build submission</Link>
              </div>
          </div>

          <div className="card">
            <h3 className="font-semibold">Mock Interview Practice</h3>
            <p className="mt-2 text-sm muted">Practice timed questions and review model answers.</p>
              <div className="mt-4">
                <Link href="/mock" className="btn" style={{ backgroundColor: 'var(--accent)', color: '#000' }}>Start practice</Link>
              </div>
          </div>

          <div className="card">
            <h3 className="font-semibold">CPD Tracker</h3>
            <p className="mt-2 text-sm muted">Record CPD activities and hours towards professional development.</p>
              <div className="mt-4">
                <Link href="/cpd" className="btn btn-ghost">Add CPD</Link>
              </div>
          </div>

          <div className="card col-span-full">
            <h3 className="font-semibold">Final Assessment Checklist</h3>
            <p className="mt-2 text-sm muted">Checklist to confirm readiness for submission and interview.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/final-checklist" className="btn btn-primary">Open checklist</Link>
              </div>
          </div>
        </section>

        {/* Today's Focus */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow">
            <h4 className="font-semibold">Today&apos;s Focus</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>• Study one competency</li>
              <li>• Add one diary entry</li>
              <li>• Practise five interview questions</li>
            </ul>
            <div className="mt-4">
              <button className="inline-block rounded bg-blue-600 px-3 py-1 text-sm text-white">Start now</button>
            </div>
          </div>

          {/* Weak Areas */}
          <div className="rounded-lg bg-white p-6 shadow sm:col-span-2">
            <h4 className="font-semibold">Weak Areas</h4>
            <p className="mt-2 text-sm text-slate-600">Competencies that need improvement — focus suggested below.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded border p-3">
                <div className="text-sm font-medium">Valuation of Complex Assets</div>
                <div className="mt-1 text-xs text-slate-500">Suggested: review valuation module</div>
              </div>
              <div className="rounded border p-3">
                <div className="text-sm font-medium">Contract Administration</div>
                <div className="mt-1 text-xs text-slate-500">Suggested: add diary evidence</div>
              </div>
              <div className="rounded border p-3">
                <div className="text-sm font-medium">Client Communication</div>
                <div className="mt-1 text-xs text-slate-500">Suggested: mock interview practice</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
