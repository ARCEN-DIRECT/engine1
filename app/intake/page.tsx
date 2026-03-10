import Link from "next/link"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = {
  title: "Intake — ARCEN Direct",
  description:
    "Structured intake entry point for one employer unfair dismissal response matter.",
}

export default function IntakePage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />

      <section className="border-b border-gray-100 px-8 pb-16 pt-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A8A]">
            ARCEN DIRECT
          </p>
          <h1 className="mb-4 max-w-2xl text-3xl font-bold text-gray-900 md:text-4xl">
            Structured Intake
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
            This intake applies to one employer unfair dismissal response matter.
            Complete each section in sequence to prepare the matter for review,
            payment, and transfer.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="border border-gray-200 bg-white p-8">
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
              Intake structure
            </p>
            <ul className="space-y-3">
              {[
                "Matter details",
                "Employment profile",
                "Chronology",
                "Attachments",
                "Review",
                "Payment",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600">
                  <div className="mt-0.5 h-4 w-1 flex-shrink-0 bg-[#1E3A8A]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 bg-gray-50 p-8">
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
              Current matter pricing
            </p>
            <p className="mb-1 text-3xl font-bold text-gray-900">$880</p>
            <p className="mb-6 text-xs text-gray-400">AUD per matter</p>

            <p className="mb-3 text-sm leading-relaxed text-gray-500">
              Optional 24-Hour Acceleration Booster:
            </p>
            <p className="mb-6 text-xl font-semibold text-gray-900">+$290 AUD</p>

            <p className="text-xs leading-relaxed text-gray-400">
              Processing begins once intake completion requirements are satisfied.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-xl font-semibold text-gray-900">Before continuing</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <ul className="space-y-3">
                {[
                  "One intake applies to one matter only.",
                  "Use complete and accurate dates where available.",
                  "Prepare employment records and supporting files before beginning.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="mt-0.5 h-4 w-1 flex-shrink-0 bg-[#1E3A8A]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ul className="space-y-3">
                {[
                  "ARCEN Direct does not provide legal advice or legal representation.",
                  "The service is limited to structured employer response documentation.",
                  "Urgent handling requires sufficient intake completion.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-500">
                    <div className="mt-0.5 h-4 w-1 flex-shrink-0 bg-gray-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 sm:flex-row">
          <Link
            href="/intake/matter"
            className="inline-block bg-[#1E3A8A] px-8 py-3 text-sm tracking-wide text-white transition-colors hover:bg-[#1e3070]"
          >
            Begin Matter Details
          </Link>
          <Link
            href="/pricing"
            className="inline-block px-2 py-3 text-sm text-[#1E3A8A] underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            Review pricing
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
