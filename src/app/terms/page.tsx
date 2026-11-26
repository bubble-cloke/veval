export const metadata = {
  title: "Terms of Use — AI Business Suite",
  description: "Terms and conditions for using AI Business Suite.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Terms of Use</h1>
        <p className="text-sm text-slate-500 mt-2">Effective January 1, 2026</p>
      </div>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Service agreement</h2>
        <p className="text-slate-600 leading-relaxed">
          AI Business Suite provides AI-generated client reports through AWS Marketplace. You agree to use the service in compliance with AWS Marketplace terms and this agreement.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Billing and payments</h2>
        <p className="text-slate-600 leading-relaxed">
          All payments are handled exclusively through AWS Marketplace. The app does not collect, store, or process any payment information. Refunds are handled by AWS per the 48-hour policy.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Data handling</h2>
        <p className="text-slate-600 leading-relaxed">
          Report content is sent to OpenRouter for AI generation. By using this service, you consent to data disclosure to OpenRouter. See our Privacy Policy for details.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Limitation of liability</h2>
        <p className="text-slate-600 leading-relaxed">
          The service is provided &quot;as is&quot;. We are not liable for errors in AI-generated content or for any business decisions made based on generated reports.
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
