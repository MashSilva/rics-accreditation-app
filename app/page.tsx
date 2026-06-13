export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <header className="border-b bg-transparent">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-lg font-semibold">MRICS APC Prep</h1>
          <nav className="space-x-4 text-sm hidden sm:block">
            <a href="#features" className="hover:underline">Features</a>
            <a href="#how" className="hover:underline">How it helps</a>
            <a href="/dashboard" className="hover:underline">Dashboard</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-transparent">
          <div className="container py-12 lg:flex lg:items-center lg:justify-between lg:py-20">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Prepare for Your MRICS APC with Confidence</h2>
              <p className="mt-4 text-sm muted">Study pathway-based competencies, track your diary, prepare your submission, and practise mock interview questions in one platform.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/profile" className="btn btn-primary">Start Your APC Journey</a>
                <a href="#features" className="btn btn-ghost">Explore features</a>
              </div>
            </div>
            <div className="mt-8 w-full max-w-md lg:mt-0">
              <div className="card hero p-6 flex items-center justify-center">
                <div className="w-full">
                  <h3 className="text-lg font-semibold">Snapshot</h3>
                  <p className="mt-2 text-sm muted">Pathway progress and diary at a glance.</p>
                  <div className="mt-4">
                    <div className="h-3 w-full rounded-full bg-slate-200">
                      <div className="h-3 rounded-full" style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent-2))', width: '34%' }} />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm muted">Competencies complete</div>
                      <div className="text-sm font-medium">34%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container mt-12">
          <h3 className="text-2xl font-semibold">Platform features</h3>
          <p className="mt-2 text-slate-600">Essential tools for MRICS APC candidates.</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow">
              <h4 className="font-semibold">Pathway-Based Learning</h4>
              <p className="mt-2 text-sm text-slate-600">Follow structured modules tailored to your RICS pathway.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow">
              <h4 className="font-semibold">Competency Guidance</h4>
              <p className="mt-2 text-sm text-slate-600">Step-by-step advice to prepare evidence for each competency.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow">
              <h4 className="font-semibold">APC Diary Tracker</h4>
              <p className="mt-2 text-sm text-slate-600">Log tasks, attach evidence and reflect on your experience.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow">
              <h4 className="font-semibold">Submission Builder</h4>
              <p className="mt-2 text-sm text-slate-600">Assemble and export your submission with helpful templates.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow">
              <h4 className="font-semibold">Mock Interview Q&amp;A</h4>
              <p className="mt-2 text-sm text-slate-600">Practice scenario questions and receive model answers.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow">
              <h4 className="font-semibold">Progress Dashboard</h4>
              <p className="mt-2 text-sm text-slate-600">Track completion across pathways, competencies and CPD.</p>
            </div>
          </div>
        </section>

        {/* How it helps */}
        <section id="how" className="container mt-12">
          <h3 className="text-2xl font-semibold">How this platform helps</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h4 className="font-medium">Learn competencies</h4>
              <p className="mt-2 text-sm text-slate-600">Structured modules mapped to RICS competency requirements.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h4 className="font-medium">Record experience</h4>
              <p className="mt-2 text-sm text-slate-600">Diary tools to log evidence, hours and reflections.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h4 className="font-medium">Prepare final submission</h4>
              <p className="mt-2 text-sm text-slate-600">Submission builder with templates and validation checks.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h4 className="font-medium">Practise interview answers</h4>
              <p className="mt-2 text-sm text-slate-600">Timed questions and example responses to build confidence.</p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-16 bg-blue-600 py-12">
          <div className="container flex flex-col items-center justify-between text-center text-white sm:flex-row sm:text-left">
            <div>
              <h3 className="text-2xl font-semibold">Ready to become MRICS?</h3>
              <p className="mt-2 text-blue-100">Start your APC journey with structured learning and practical tools.</p>
            </div>
            <div className="mt-6 sm:mt-0">
              <a href="/dashboard" className="inline-flex items-center rounded-md bg-white px-6 py-3 font-medium text-blue-600">Start Your APC Journey</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-6">
        <div className="container flex items-center justify-between">
          <div className="text-sm text-slate-600">© {new Date().getFullYear()} MRICS APC Prep</div>
          <div className="text-sm text-slate-600">Designed for Quantity Surveying and other RICS pathways</div>
        </div>
      </footer>
    </div>
  );
}
