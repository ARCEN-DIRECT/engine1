import Link from "next/link"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = {
  title: "How It Works — ARCEN Direct",
  description:
    "How ARCEN Direct handles structured employer unfair dismissal response intake, chronology, attachments, review, payment, and preparation for transfer.",
}

export default function HowItWorksPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />

      <section className="border-b border-gray-100 px-8 pb-16 pt-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A8A]">
            ARCEN DIRECT
          </p>
          <h1 className="mb-4 max-w-3xl text-3xl font-bold text-gray-900 md:text-4xl">
            How ARCEN Direct works
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
            ARCEN Direct provides a structured employer response documentation pathway for one
            unfair dismissal matter. The process is designed to organise intake, chronology,
            attachments, review, payment, and preparation for transfer in a controlled sequence.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-xl font-semibold text-gray-900">Process sequence</h2>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {[
              {
                n: "1",
                title: "Matter intake",
                body: "Enter the core matter information, dates, and unfair dismissal response details required to begin structured intake.",
              },
              {
                n: "2",
                title: "Employment profile capture",
                body: "Provide the employment background, workplace context, and relevant role information for the matter.",
              },
              {
                n: "3",
                title: "Chronology sequencing",
                body: "Build a time-ordered chronology using structured event capture for more consistent organisation of the matter history.",
              },
              {
                n: "4",
                title: "Attachment registration",
                body: "Upload and register supporting files within a structured attachment pathway linked to the matter.",
              },
              {
                n: "5",
                title: "Review and payment",
                body: "Review the structured matter output, then complete payment for the Employer Response Activation Pack and any optional acceleration path.",
              },
              {
                n: "6",
                title: "Preparation for transfer",
                body: "Once intake completion requirements are satisfied, the matter is prepared for transfer within the ARCEN processing pathway.",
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

      <section className="border-b border-gray-100 bg-gray-50 px-8 py-16">
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">What is included</h2>
            <ul className="space-y-3">
              {[
                "Structured matter intake",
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
            <h2 className="mb-6 text-xl font-semibold text-gray-900">What is not included</h2>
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

      <section className="border-b border-gray-100 px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">Timing and activation</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
            Processing begins once intake completion requirements are satisfied. The standard public
            price is $880 AUD per matter, with an optional 24-Hour Acceleration Booster available
            for urgent matters where sufficient intake completion has been achieved.
          </p>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 sm:flex-row">
          <Link
            href="/start"
            className="inline-block bg-[#1E3A8A] px-8 py-3 text-sm tracking-wide text-white transition-colors hover:bg-[#1e3070]"
          >
            Start Employer Response Intake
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
