export const metadata = {
  title: "Privacy Policy — AI Business Suite",
  description: "How AI Business Suite handles your data.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mt-2">Last updated: January 1, 2026</p>
      </div>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">What we collect</h2>
        <p className="text-slate-600 leading-relaxed">
          We collect your email address, organization name, and the data you provide for report generation. We do not collect payment information — all billing flows through AWS Marketplace.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Third-party data processing</h2>
        <p className="text-slate-600 leading-relaxed">
          Report content is processed through OpenRouter (our AI provider). Buyer data is disclosed to OpenRouter for generation. Read our data handling disclosure below.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Data retention</h2>
        <p className="text-slate-600 leading-relaxed">
          Audit logs are retained for a minimum of 1 year. Usage records are retained for billing reconciliation. Your account data is stored in MongoDB on our VPS.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Your rights</h2>
        <p className="text-slate-600 leading-relaxed">
          You can request deletion of your account by contacting support. Report content can be deleted from the reports list at any time.
        </p>
      </section>
      <div className="pt-8 border-t border-slate-200">
        <a href="/" className="text-brand-600 hover:text-brand-700 text-sm font-medium">
          ← Back to home
        </a>
      </div>
    </div>
  );
}
