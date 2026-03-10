import Link from "next/link"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = {
  title: "ARCEN Direct — Unfair Dismissal Employer Response Documentation",
  description:
    "Structured intake and documentation processing for unfair dismissal employer responses. Capture matter details, build chronology, register attachments, and prepare materials for transfer.",
}

export default function HomePage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />

      {/* Hero */}
      <section className="border-b border-gray-100 px-8 pb-20 pt-24">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A8A]">
            ARCEN DIRECT
          </p>
          <h1 className="mb-6 max-w-2xl text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Employer Unfair Dismissal Response Documentation
          </h1>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-gray-500">
            ARCEN Direct provides a structured documentation processing environment for employer responses in unfair dismissal matters.
          </p>
          <p className="mb-10 text-sm leading-relaxed text-gray-500">
            $880 AUD per matter. Optional 24-Hour Acceleration Booster available.
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row">
            <Link
              href="/start"
              className="inline-block bg-[#1E3A8A] px-8 py-3 text-sm tracking-wide text-white transition-colors hover:bg-[#1e3070]"
            >
              Start Employer Response Intake
            </Link>
            <Link
              href="/how-it-works"
              className="inline-block px-2 py-3 text-sm text-[#1E3A8A] underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-xl font-semibold text-gray-900">What happens next</h2>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {[
              {
                n: "1",
                title: "Enter your matter details",
                body: "Provide the key employment details, relevant dates, and core matter information required to begin structured intake.",
              },
              {
                n: "2",
                title: "Build a structured chronology",
                body: "Record events in a clear time-ordered format using controlled categories for more consistent matter organisation.",
              },
              {
                n: "3",
                title: "Register your files",
                body: "Upload and organise supporting documents within a structured attachment register for the matter.",
              },
              {
                n: "4",
                title: "Review, pay, and prepare for transfer",
                body: "Preview the structured output, complete payment, and prepare the matter for processing and transfer.",
              },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex items-start gap-6">
                <span className="flex-shrink-0 text-3xl font-bold leading-none text-[#1E3A8A]">
                  {n}
                </span>
                <div>
                  <p className="mb-1 text-sm font-semibold text-gray-900">{title}</p>
                  <p className="text-sm leading-relaxed text-gray-500">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-b border-gray-100 bg-gray-50 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Pricing</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500">
                Fixed pricing for one unfair dismissal employer response matter.
              </p>
            </div>
            <Link
              href="/pricing"
              className="hidden text-sm text-[#1E3A8A] underline underline-offset-4 transition-opacity hover:opacity-70 md:inline-block"
            >
              View pricing details
            </Link>
          </div>

          <div className="grid max-w-2xl gap-6 md:grid-cols-2">
            <div className="border border-gray-200 bg-white p-8">
              <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
                Employer Response Activation Pack
              </p>
              <p className="mb-1 text-3xl font-bold text-gray-900">$880</p>
              <p className="mb-6 text-xs text-gray-400">AUD per matter</p>
              <ul className="space-y-2">
                {[
                  "Structured intake",
                  "Employment profile capture",
                  "Chronology sequencing",
                  "Attachment registration",
                  "Draft preview",
                  "Preparation for transfer",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-gray-500">
                    <div className="mt-0.5 h-3.5 w-1 flex-shrink-0 bg-[#1E3A8A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-200 bg-white p-8">
              <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
                24-Hour Acceleration Booster
              </p>
              <p className="mb-1 text-3xl font-bold text-gray-900">+$290</p>
              <p className="mb-6 text-xs text-gray-400">AUD optional add-on</p>
              <p className="text-xs leading-relaxed text-gray-500">
                Priority processing pathway for urgent matters, subject to intake completion requirements.
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs text-gray-400">
            Processing begins once intake completion requirements are satisfied.
          </p>
        </div>
      </section>

      {/* What it does / does not do */}
      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">What ARCEN Direct does</h2>
            <ul className="space-y-3">
              {[
                "Matter intake",
                "Employment profile capture",
                "Chronology sequencing",
                "Attachment registration",
                "Draft preview generation",
                "Preparation for transfer",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                  <div className="mt-0.5 h-4 w-1 flex-shrink-0 bg-[#1E3A8A]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">What it does not do</h2>
            <ul className="space-y-3">
              {[
                "Legal advice",
                "Legal representation",
                "Law firm services",
                "Outcome prediction",
                "Case-strength assessment",
                "Strategic legal opinion",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                  <div className="mt-0.5 h-4 w-1 flex-shrink-0 bg-gray-200" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-gray-400">
              ARCEN Direct is a structured administrative documentation processing service. It is not a law firm.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-xl font-semibold text-gray-900">Frequently asked questions</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                q: "What matters is ARCEN Direct designed for?",
                a: "ARCEN Direct v1 is focused on unfair dismissal employer response documentation.",
              },
              {
                q: "Does ARCEN Direct provide legal advice?",
                a: "No. ARCEN Direct is a structured administrative documentation processing service.",
              },
              {
                q: "When does the processing window begin?",
                a: "Processing begins once intake completion requirements are satisfied.",
              },
              {
                q: "Can I use one intake for more than one matter?",
                a: "No. One intake applies to one matter only.",
              },
            ].map(({ q, a }) => (
              <div key={q}>
                <p className="mb-2 text-sm font-semibold text-gray-900">{q}</p>
                <p className="text-sm leading-relaxed text-gray-500">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-8 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gray-400">Begin today</p>
          <h2 className="mb-4 text-2xl font-bold text-gray-900">
            Start your unfair dismissal intake
          </h2>
          <p className="mb-8 max-w-md text-sm leading-relaxed text-gray-500">
            Structured intake for one unfair dismissal employer response matter.
          </p>
          <Link
            href="/start"
            className="inline-block bg-[#1E3A8A] px-8 py-3 text-sm tracking-wide text-white transition-colors hover:bg-[#1e3070]"
          >
            Start Employer Response Intake
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
