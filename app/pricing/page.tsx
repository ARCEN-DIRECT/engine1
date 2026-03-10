import Link from "next/link"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = {
  title: "Pricing — ARCEN Direct",
  description:
    "Fixed pricing for one unfair dismissal employer response matter, including an optional 24-hour acceleration pathway.",
}

export default function PricingPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />

      <section className="border-b border-gray-100 px-8 pb-16 pt-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A8A]">
            ARCEN DIRECT
          </p>
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Pricing for Employer Unfair Dismissal Response Documentation
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-gray-500">
            ARCEN Direct uses a fixed-price structure for employer unfair dismissal response documentation.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto grid max-w-2xl gap-6 md:grid-cols-2">
          <div className="border border-gray-200 p-8">
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
              Employer Response Activation Pack
            </p>
            <p className="mb-1 text-4xl font-bold text-gray-900">$880</p>
            <p className="mb-8 text-xs text-gray-400">AUD per matter</p>

            <ul className="mb-8 space-y-3">
              {[
                "Structured matter intake",
                "Employment profile capture",
                "Chronology sequencing",
                "Attachment registration",
                "Draft preview generation",
                "Preparation for transfer",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs text-gray-500">
                  <div className="mt-0.5 h-3.5 w-1 flex-shrink-0 bg-[#1E3A8A]" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-xs text-gray-400">One matter only.</p>
          </div>

          <div className="border border-gray-200 p-8">
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
              24-Hour Acceleration Booster
            </p>
            <p className="mb-1 text-4xl font-bold text-gray-900">+$290</p>
            <p className="mb-8 text-xs text-gray-400">AUD optional add-on</p>

            <p className="mb-4 text-sm leading-relaxed text-gray-500">
              Priority processing pathway for urgent matters, subject to intake completion requirements.
            </p>
            <p className="text-xs leading-relaxed text-gray-400">
              The Acceleration Booster applies only where the intake is complete enough to support accelerated handling.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-gray-50 px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">Timing</h2>
          <p className="mb-3 max-w-xl text-sm leading-relaxed text-gray-500">
            The standard processing window is tied to intake completion, not merely account creation or payment.
            Processing begins once intake completion requirements are satisfied.
          </p>
          <p className="text-sm font-semibold text-gray-700">
            One matter. One price. One optional acceleration path.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-sm font-semibold text-gray-900">Frequently asked questions</h2>
          <div className="max-w-2xl space-y-6">
            {[
              {
                q: "Does the $880 price apply to all employers?",
                a: "Yes. The current public pricing model is one standard price per unfair dismissal matter.",
              },
              {
                q: "Can I combine multiple matters into one intake?",
                a: "No. One intake applies to one matter only.",
              },
              {
                q: "Is legal advice included?",
                a: "No. ARCEN Direct is structured administrative documentation processing infrastructure only.",
              },
              {
                q: "Does payment start the clock automatically?",
                a: "No. The processing window begins once intake completion requirements are satisfied.",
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

      <section className="px-8 py-16">
        <div className="mx-auto max-w-4xl">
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
