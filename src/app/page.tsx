export const metadata = {
  title: "AI Business Suite — Client Reports Billed Through AWS",
  description:
    "Generate branded client reports in minutes. Buy only the services you need on your AWS bill.",
};

function Mark({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg bg-brand-600 ${className}`}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3" y="2.5" width="10" height="2" rx="1" fill="#fff" />
        <rect x="3" y="7" width="7" height="2" rx="1" fill="#fff" opacity=".8" />
        <rect x="3" y="11.5" width="10" height="2" rx="1" fill="#fff" opacity=".55" />
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <Mark className="h-8 w-8" />
      <span className="font-display text-lg font-semibold tracking-tight">
        AI Business Suite
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="/" aria-label="AI Business Suite home">
            <Logo />
          </a>
          <div className="flex items-center gap-2 sm:gap-6">
            <div className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <a href="#services" className="hover:text-slate-900">
                Services
              </a>
              <a href="#how-it-works" className="hover:text-slate-900">
                How buying works
              </a>
              <a href="#faq" className="hover:text-slate-900">
                FAQ
              </a>
            </div>
            <a
              href="/login"
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Sign in
            </a>
            <a
              href="https://aws.amazon.com/marketplace"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 sm:inline-block"
            >
              Subscribe on AWS Marketplace
            </a>
          </div>
        </div>
      </nav>

      <header className="border-t border-transparent">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Client-ready reports.
              <br />
              On your AWS bill.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              AI Business Suite drafts branded project reports from your notes.
              Edit them section by section and export as PDF or Word — and pay
              through the AWS account you already have.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://aws.amazon.com/marketplace"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Subscribe on AWS Marketplace
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                How buying works
              </a>
            </div>
            <p className="mt-5 text-sm text-slate-500">
              ReportGen starts at $299 per month and includes 30 reports. Extra
              runs are $2 each.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl border border-slate-200 bg-white"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-8 translate-y-8 rounded-xl border border-slate-200 bg-slate-50"
            />
            <div className="relative rounded-xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-24px_rgba(8,36,34,0.28)] sm:p-9">
              <div className="flex items-baseline justify-between">
                <p className="text-[13px] text-slate-500">Project status report</p>
                <p className="text-[13px] text-slate-400">Nov 3, 2026</p>
              </div>
              <h2 className="font-report mt-4 text-[1.4rem] font-medium tracking-tight text-slate-900">
                Nimbus CRM migration, week 14
              </h2>
              <p className="mt-1 text-[13px] text-slate-500">
                Prepared for Brightline Group
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm font-semibold text-slate-500">
                  Executive summary
                </p>
                <p className="font-report mt-2 text-[15px] leading-relaxed text-slate-800">
                  Data loads completed in every test environment this week.
                  Reporting parity held at 98.7 percent, ahead of plan.
                </p>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-500">Findings</p>
                <div className="mt-2 grid grid-cols-[1.1fr_0.9fr_1.2fr] gap-x-4 text-[13px]">
                  <p className="text-slate-400">Workstream</p>
                  <p className="text-slate-400">Status</p>
                  <p className="text-slate-400">Detail</p>
                  <p className="py-1.5 text-slate-700">Data load</p>
                  <p className="py-1.5 text-emerald-700">Complete</p>
                  <p className="py-1.5 text-slate-500">All environments</p>
                  <p className="border-t border-slate-100 py-1.5 text-slate-700">
                    Report parity
                  </p>
                  <p className="border-t border-slate-100 py-1.5 text-amber-700">
                    In progress
                  </p>
                  <p className="border-t border-slate-100 py-1.5 text-slate-500">
                    98.7% of fields
                  </p>
                  <p className="border-t border-slate-100 py-1.5 text-slate-700">
                    Training
                  </p>
                  <p className="border-t border-slate-100 py-1.5 text-slate-500">
                    Scheduled
                  </p>
                  <p className="border-t border-slate-100 py-1.5 text-slate-500">
                    Week 16 cutover
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-500">Next steps</p>
                <p className="font-report mt-2 text-[15px] leading-relaxed text-slate-800">
                  Sign off on the production cutover date and schedule the
                  train-the-team session.
                </p>
              </div>

              <div className="mt-7 flex items-baseline justify-between border-t border-slate-200 pt-4 text-[13px] text-slate-500">
                <p>Drafted by AI Business Suite</p>
                <p>Exports as PDF, DOCX</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="services" className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The services
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Subscribe to each service separately — none comes bundled, none is
            required. Your AWS bill lists exactly what you used.
          </p>

          <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="grid gap-4 p-6 sm:grid-cols-[1.6fr_1fr] sm:items-start sm:gap-6">
              <div>
                <h3 className="font-display text-lg font-semibold">
                  Report Generation
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  AI drafts of client and project reports, editable section by
                  section, with PDF and Word export.
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-xl font-semibold">
                  $299 <span className="text-sm font-normal text-slate-500">/ unit · month</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">30 reports included monthly</p>
                <p className="mt-2 flex items-center gap-2 sm:justify-end">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-sm text-slate-600">Available now</span>
                </p>
              </div>
            </div>

            <div className="grid gap-4 border-t border-slate-200 p-6 sm:grid-cols-[1.6fr_1fr] sm:items-start sm:gap-6">
              <div>
                <h3 className="font-display text-lg font-semibold">
                  Extra Report Runs
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Additional reports when you go past the 30 included per unit.
                  Metered hourly, charged on your AWS bill.
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-xl font-semibold">
                  $2.00 <span className="text-sm font-normal text-slate-500">/ report</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">Pay as you go</p>
                <p className="mt-2 flex items-center gap-2 sm:justify-end">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-sm text-slate-600">Available now</span>
                </p>
              </div>
            </div>

            {[
              {
                name: "SOP Generator",
                description:
                  "Turn meeting notes and recordings into SOPs and training documents.",
                price: "$199",
                unit: "/ unit · month",
              },
              {
                name: "Proposal Writer",
                description:
                  "Draft proposals and RFP responses from your existing knowledge base.",
                price: "$399",
                unit: "/ unit · month",
              },
              {
                name: "Email Drafting Agent",
                description:
                  "Draft client follow-ups, status notes and invoice chase emails.",
                price: "$149",
                unit: "/ unit · month",
              },
            ].map((service) => (
              <div
                key={service.name}
                className="grid gap-4 border-t border-slate-200 bg-slate-50/60 p-6 sm:grid-cols-[1.6fr_1fr] sm:items-start sm:gap-6"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-400">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                    {service.description}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-xl font-semibold text-slate-400">
                    {service.price}{" "}
                    <span className="text-sm font-normal text-slate-400">{service.unit}</span>
                  </p>
                  <p className="mt-1 text-sm text-slate-500">When it ships</p>
                  <p className="mt-2 flex items-center gap-2 sm:justify-end">
                    <span className="h-2 w-2 rounded-full bg-slate-300" />
                    <span className="text-sm text-slate-500">Coming soon</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-slate-500">
            One-year terms are available for all paid services and save two
            months versus monthly. All pricing is on AWS Marketplace in USD.
          </p>
        </div>
      </section>

      <section id="how-it-works" className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            How buying works
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            The whole purchase runs through AWS Marketplace. You never enter
            card details or sign a new contract on this site.
          </p>

          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
            {[
              {
                title: "Subscribe on AWS Marketplace",
                body: "Pick Report Generation, and any other services, on our listing. The quantity you choose becomes a line on your AWS bill.",
              },
              {
                title: "Register your buyer email",
                body: "AWS redirects you back with a secure token. The registration page collects the email tied to your subscription.",
              },
              {
                title: "Set up your workspace",
                body: "Create your organization, choose a report template and invite teammates.",
              },
              {
                title: "Generate and export",
                body: "Draft a report, edit it, then export PDF or Word. Usage is metered hourly; extra runs appear on your AWS bill.",
              },
            ].map((step, i) => (
              <li key={step.title}>
                <div className="flex items-center gap-3">
                  <span className="font-display grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-300 text-sm font-semibold text-brand-700">
                    {i + 1}
                  </span>
                  <span className="h-px flex-1 bg-slate-200 md:hidden" />
                </div>
                <h3 className="mt-4 font-semibold leading-snug">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Straight answers
              </h2>
              <p className="mt-3 text-slate-600">
                The questions buyers ask before subscribing.
              </p>
            </div>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {[
                {
                  q: "Do I pay AI Business Suite directly?",
                  a: "No. Subscriptions and metered usage appear on your AWS bill. Refunds within 48 hours of purchase are handled by AWS Support.",
                },
                {
                  q: "Is my data used to train AI models?",
                  a: "No. Reports are generated through OpenRouter, and neither your prompts nor your reports are used for model training. The full picture is in our data-handling disclosure.",
                },
                {
                  q: "What happens if I cancel?",
                  a: "Your subscription ends on AWS. Within an hour your workspace becomes read-only, and you can still export every report you already created.",
                },
                {
                  q: "Can I buy just one service?",
                  a: "Yes. Every service is a separate Marketplace dimension. Start with Report Generation and add others later as quantities on the same subscription.",
                },
              ].map((item) => (
                <details key={item.q} className="faq-item px-6">
                  <summary className="py-4 font-medium text-slate-900">
                    {item.q}
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-24">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Set it up in one visit
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Subscribe once on AWS Marketplace, register your buyer email, and
            your team can start drafting the same day.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="https://aws.amazon.com/marketplace"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-slate-200"
            >
              Subscribe on AWS Marketplace
            </a>
            <a
              href="/login"
              className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Sign in
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-ink pb-10 pt-12 text-sm text-slate-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <Mark className="h-8 w-8" />
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  AI Business Suite
                </span>
              </div>
              <p className="mt-4 max-w-xs leading-relaxed">
                Client-ready reports and documents, billed through your AWS
                account.
              </p>
            </div>
            <div>
              <h3 className="text-white">Services</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href="#services" className="hover:text-white">
                    Report Generation
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Extra Report Runs
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white">
                    How buying works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white">Legal</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href="/privacy" className="hover:text-white">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-white">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="/data-handling" className="hover:text-white">
                    Data handling
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white">Support</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href="mailto:support@aibusinesssuite.example"
                    className="hover:text-white"
                  >
                    support@aibusinesssuite.example
                  </a>
                </li>
                <li>
                  <a
                    href="https://aws.amazon.com/marketplace"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    AWS Marketplace
                  </a>
                </li>
                <li>
                  <a href="/login" className="hover:text-white">
                    Sign in
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <p>© 2026 AI Business Suite. All rights reserved.</p>
            <p>Refunds within 48 hours are handled by AWS Support.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
