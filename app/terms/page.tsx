export const metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <main className="container">
        <h1 className="text-2xl font-bold">Terms of Service</h1>
        <p className="mt-4">This site is provided as a front-end prototype for MRICS APC preparation. Use at your own risk. No warranties are provided.</p>

        <section className="mt-6 card">
          <h2 className="font-semibold">Acceptable use</h2>
          <p className="mt-2 muted">Do not use the site for unlawful activities. Respect intellectual property and privacy.</p>
        </section>
      </main>
    </div>
  );
}
