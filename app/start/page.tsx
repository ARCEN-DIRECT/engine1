import Link from "next/link"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = {
  title: "Start Intake — ARCEN Direct",
  description:
    "Begin structured intake for one employer unfair dismissal response matter.",
}

export default function StartPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />

      <section className="border-b border-gray-100 px-8 pb-16 pt-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A8A]">
            ARCEN DIRECT
          </p>
          <h1 className="mb-4 max-w-2xl text-3xl font-bold text-gray-900 md:text-4xl">
            Start Employer Response Intake
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-gray-500">
            Begin structured intake for one unfair dismissal employer response matter.
            You will be guided through matter details, employment information,
            chronology, attachments, review, and payment.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="border border-gray-200 bg-white p-8">
            <p className="mb-4 text-xs uppercase tracking-[0.18em] text-gray-400">
              Before you begin
            </p>
            <ul className="space-y-3">
              {[
                "This intake applies to one matter only.",
                "ARCEN Direct is a structured administrative documentation processing service.",
                "ARCEN Direct does not provide legal advice or legal representation.",
                "Processing begins once intake completion requirements are satisfied.",
                "You should have your key dates, employment details, and supporting materials ready.",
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
              Current pricing
            </p>
            <p className="mb-1 text-3xl font-bold text-gray-900">$880</p>
            <p className="mb-6 text-xs text-gray-400">AUD per matter</p>

            <p className="mb-3 text-sm leading-relaxed text-gray-500">
              Optional 24-Hour Acceleration Booster:
            </p>
            <p className="mb-6 text-xl font-semibold text-gray-900">+$290 AUD</p>

            <p className="text-xs leading-relaxed text-gray-400">
              Priority processing is available for urgent matters where intake completion requirements are met.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-xl font-semibold text-gray-900">Intake pathway</h2>
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {[
              {
                n: "1",
                title: "Matter details",
                body: "Enter the core matter information and key dates relevant to the unfair dismissal response.",
              },
              {
                n: "2",
                title: "Employment profile",
                body: "Provide the employment background, role details, and relevant workplace information.",
              },
              {
                n: "3",
                title: "Chronology",
                body: "Build a structured time-ordered account of the relevant events.",
              },
              {
                n: "4",
                title: "Attachments",
                body: "Register and upload the supporting documents for the matter.",
              },
              {
                n: "5",
                title: "Review",
                body: "Check the structured intake before payment and final preparation.",
              },
              {
                n: "6",
                title: "Payment and preparation for transfer",
                body: "Complete payment and prepare the matter for processing and transfer.",
              },
            ].map(({ n, title, body }) => (
              <div key={n} className="flex items-start gap-5">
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

      <section className="border-b border-gray-100 px-8 py-12 bg-gray-50">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">Important note</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
            ARCEN Direct is built for structured employer response documentation in unfair dismissal matters.
            It does not assess the strength of your matter, predict outcomes, or provide strategic legal advice.
          </p>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 sm:flex-row">
          <Link
            href="/intake"
            className="inline-block bg-[#1E3A8A] px-8 py-3 text-sm tracking-wide text-white transition-colors hover:bg-[#1e3070]"
          >
            Continue to Intake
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
