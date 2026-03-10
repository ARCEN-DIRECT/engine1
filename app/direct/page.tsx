import Link from "next/link"

export const metadata = {
  title: "ARCEN Direct — Structured Employer Response for FWC Matters",
  description:
    "Structured employer response infrastructure for employment law firms, workplace relations consultants, and HR compliance teams. Formal intake, deterministic chronology, integrity-gated export. From $790 AUD.",
}

export default function DirectPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* Header */}
      <header className="border-b border-gray-100 px-8 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1E3A8A]">ARCEN</span>
            <span className="text-xs text-gray-400 ml-2 tracking-widest uppercase">Direct</span>
          </div>
          <Link
            href="/intake"
            className="text-xs tracking-widest uppercase text-[#1E3A8A] font-medium hover:opacity-70 transition-opacity"
          >
            Activate Intake
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="px-8 pt-24 pb-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-gray-400 mb-8">
            Structured Employer Response Infrastructure
          </p>
          <h1 className="text-4xl font-light text-gray-900 leading-snug max-w-2xl mb-6 tracking-tight">
            Formal workplace claim received.<br />
            Structured response required.
          </h1>
          <p className="text-sm text-gray-500 max-w-xl leading-relaxed mb-3">
            For employment law firms, workplace relations consultants, and HR compliance teams
            managing employer-side responses to formal workplace claims.
          </p>
          <p className="text-sm text-gray-400 max-w-xl leading-relaxed mb-10">
            ARCEN Direct structures the matter — chronology, documentation, containment — before drafting
            and advisory work commence.
          </p>
          <Link
            href="/intake"
            className="inline-block bg-[#1E3A8A] text-white px-8 py-3 text-sm tracking-wide hover:bg-[#1e3070] transition-colors"
          >
            Activate Structured Intake
          </Link>
        </div>
      </section>

      {/* Credibility signals */}
      <section className="px-8 py-10 border-b border-gray-100 bg-gray-50">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-3">
            <div className="w-1 h-8 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-500 leading-relaxed">
              Neutral, deterministic documentation system — no editorial judgement applied
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-1 h-8 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-500 leading-relaxed">
              Designed for FWC formal response context — structured for compliance workflows
            </p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-1 h-8 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-gray-500 leading-relaxed">
              Integrity-gated export — structural lock applied before any document release
            </p>
          </div>
        </div>
      </section>

      {/* Formal Escalation */}
      <section className="px-8 py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Formal Escalation</p>
          </div>
          <div className="md:col-span-2 space-y-5">
            <p className="text-sm text-gray-500 leading-relaxed">
              When a workplace claim is formally received, response timelines begin.
            </p>
            <div className="space-y-2 text-sm text-gray-700 pl-4 border-l border-gray-200">
              <p>Documentation must be consolidated.</p>
              <p>Chronology must be clarified.</p>
              <p>Preparation must proceed in an orderly manner.</p>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed pt-2">
              ARCEN Direct structures the matter before drafting and advisory work commence.
            </p>
          </div>
        </div>
      </section>

      {/* Containment Process */}
      <section className="px-8 py-20 border-b border-gray-100 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-14">Containment Process</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A]">01</p>
              <p className="text-sm font-medium text-gray-900">Escalation Intake</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Structured capture of matter details and employment chronology within a controlled intake environment.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A]">02</p>
              <p className="text-sm font-medium text-gray-900">Containment Activation</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Transfer to ARCEN Standard deterministic vault. Structural lock applied. No silent modification permitted.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A]">03</p>
              <p className="text-sm font-medium text-gray-900">Submission Export</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Integrity-gated documentation package prepared for professional response drafting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intended Use */}
      <section className="px-8 py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Intended Use</p>
          </div>
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-2 text-sm text-gray-700">
              <p>Employer-side employment law firms</p>
              <p>Workplace relations consultants</p>
              <p>HR compliance teams managing formal disputes</p>
            </div>
            <div className="border-t border-gray-100 pt-6 space-y-2 text-sm text-gray-400">
              <p>ARCEN does not provide legal advice.</p>
              <p>ARCEN does not assess legal merit.</p>
              <p>ARCEN preserves structural integrity.</p>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Not designed for claimant representation or advisory substitution.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-8 py-20 border-b border-gray-100 bg-gray-50">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Activation</p>
          </div>
          <div className="md:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 p-6 space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A]">Standard</p>
                <p className="text-2xl font-light text-gray-900">$880 <span className="text-sm text-gray-400">AUD</span></p>
                <p className="text-xs text-gray-500">Completed within 48 hours</p>
                <ul className="text-xs text-gray-400 space-y-1 pt-2">
                  <li>Structured employer response</li>
                  <li>Deterministic chronology formatting</li>
                  <li>Integrity-gated export package</li>
                </ul>
              </div>
              <div className="bg-white border border-gray-200 p-6 space-y-3">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A]">Priority</p>
                <p className="text-2xl font-light text-gray-900">$1,170 <span className="text-sm text-gray-400">AUD</span></p>
                <p className="text-xs text-gray-500">Completed within 24 hours</p>
                <ul className="text-xs text-gray-400 space-y-1 pt-2">
                  <li>Everything in Standard</li>
                  <li>Expedited review queue</li>
                  <li>Formal deadline response ready</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Payment required prior to containment activation.<br />
              Engagement reflects structured processing under formal escalation timelines.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-8 py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Common Questions</p>
          </div>
          <div className="md:col-span-2 space-y-8">
            {[
              {
                q: "Who is this for?",
                a: "Employment law firms, workplace relations consultants, and HR compliance teams preparing employer-side responses under formal deadlines.",
              },
              {
                q: "Can entries be edited after activation?",
                a: "No. Once containment is activated, the structural lock is applied. Silent modification is not permitted. This is by design.",
              },
              {
                q: "Is this legal advice?",
                a: "No. ARCEN Direct is a structured documentation system. It does not assess legal merit or provide advisory guidance.",
              },
              {
                q: "Is information secure?",
                a: "Yes. All matter data is deterministically contained and integrity-gated prior to export. No data is shared externally.",
              },
              {
                q: "What happens after export?",
                a: "The structured documentation package is prepared for professional response drafting by your legal or compliance team.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="space-y-2 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <p className="text-sm font-medium text-gray-900">{q}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Proceed</p>
          </div>
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-700">If a formal application has been received:</p>
              <p className="text-sm text-gray-500">Activate Structured Escalation Intake.</p>
            </div>
            <Link
              href="/intake"
              className="inline-block bg-[#1E3A8A] text-white px-8 py-3 text-sm tracking-wide hover:bg-[#1e3070] transition-colors"
            >
              Activate Structured Intake
            </Link>
            <p className="text-xs text-gray-400">
              Standard from $880 AUD — Priority from $1,170 AUD
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-8 py-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <p className="text-xs text-gray-300 tracking-widest uppercase">ARCEN Direct</p>
          <p className="text-xs text-gray-300">Structured infrastructure. No legal advice.</p>
        </div>
      </footer>

    </main>
  )
}
