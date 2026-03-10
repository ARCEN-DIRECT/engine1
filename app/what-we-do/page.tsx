import Link from "next/link"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = {
  title: "What We Do — ARCEN Direct",
  description:
    "ARCEN Direct provides structured employer unfair dismissal response documentation intake, chronology, attachments, review, payment, and preparation for transfer.",
}

export default function WhatWeDoPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />

      <section className="border-b border-gray-100 px-8 pb-16 pt-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A8A]">
            ARCEN DIRECT
          </p>
          <h1 className="mb-4 max-w-3xl text-3xl font-bold text-gray-900 md:text-4xl">
            What ARCEN Direct does
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
            ARCEN Direct provides a structured documentation processing pathway for employer
            responses in unfair dismissal matters. It is designed to organise intake, chronology,
            attachments, review, payment, and preparation for transfer for one matter at a time.
          </p>
        </div>
      </section>

      <section className="border-b border-gray-100 px-8 py-16">
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">Included functions</h2>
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
            <h2 className="mb-6 text-xl font-semibold text-gray-900">Excluded functions</h2>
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

      <section className="border-b border-gray-100 bg-gray-50 px-8 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-xl font-semibold text-gray-900">Matter pathway</h2>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {[
              {
                n: "1",
                title: "Matter details",
                body: "Capture the core facts, key dates, and matter information relevant to the unfair dismissal response.",
              },
              {
                n: "2",
                title: "Employment information",
                body: "Record the employment background, workplace context, and related details for the matter.",
              },
              {
                n: "3",
                title: "Chronology",
                body: "Build a structured, time-ordered account of the relevant events.",
              },
              {
                n: "4",
                title: "Attachments",
                body: "Register and upload the supporting materials linked to the matter.",
              },
              {
                n: "5",
                title: "Review and payment",
                body: "Review the structured matter output and complete payment for activation.",
              },
              {
                n: "6",
                title: "Preparation for transfer",
                body: "Prepare the matter for processing and transfer once intake completion requirements are satisfied.",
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

      <section className="border-b border-gray-100 px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">Commercial structure</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-gray-500">
            ARCEN Direct currently operates on a fixed public price of $880 AUD per matter for one
            employer unfair dismissal response matter, with an optional 24-Hour Acceleration Booster
            available for urgent matters.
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
