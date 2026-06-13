export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <main className="container">
        <h1 className="text-2xl font-bold">Privacy Policy</h1>
        <p className="mt-4">This project currently does not collect personal data. If you integrate authentication or Supabase, store and process personal data according to your privacy policy and applicable law.</p>

        <section className="mt-6 card">
          <h2 className="font-semibold">What we may collect</h2>
          <ul className="mt-2 list-disc pl-5 muted">
            <li>Profile information (name, email)</li>
            <li>Diary and CPD entries you create</li>
            <li>Submission drafts you save</li>
          </ul>
        </section>

        <section className="mt-6 card">
          <h2 className="font-semibold">Third-party services</h2>
          <p className="mt-2 muted">If you enable Supabase or analytics, those services may collect data under their own policies.</p>
        </section>
      </main>
    </div>
  );
}
