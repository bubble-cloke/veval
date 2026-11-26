export const metadata = {
  title: "Data Handling — AI Business Suite",
  description: "How we handle and disclose data, including OpenRouter usage.",
};

export default function DataHandlingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">Data Handling Disclosure</h1>
        <p className="text-sm text-slate-500 mt-2">Updated January 1, 2026</p>
      </div>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Third-party AI provider</h2>
        <p className="text-slate-600 leading-relaxed">
          This service uses OpenRouter as its AI model provider. Report inputs, templates, and brand settings are transmitted to OpenRouter via secure HTTPS connections for generation. OpenRouter may process this data on its servers.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">What data is shared</h2>
        <p className="text-slate-600 leading-relaxed">
          We share only the data necessary for report generation: your report template selections, input text, and brand settings (logo URL, colors). We do not share your AWS account details, billing information, or personal data unrelated to the report.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Encryption</h2>
        <p className="text-slate-600 leading-relaxed">
          All data in transit is encrypted using TLS 1.2 or higher. At rest, your data is stored on an encrypted volume on our VPS.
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
