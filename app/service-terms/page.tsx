import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = { title: "Service Terms — ARCEN Direct" }

export default function ServiceTermsPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />
      <section className="px-8 pt-20 pb-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-[#1E3A8A] mb-8 font-medium">ARCEN DIRECT</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-12">Service Terms</h1>
          <div className="max-w-2xl space-y-8 text-sm text-gray-600 leading-relaxed">
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">What is included</h2>
              <ul className="space-y-2">
                {[
                  "Structured unfair dismissal intake processing",
                  "Employment profile capture and organisation",
                  "Chronology sequencing and structuring",
                  "Attachment registration and management",
                  "Draft response package preview",
                  "Lock and transfer-ready preparation",
                  "Transfer to downstream processing infrastructure",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-500">
                    <div className="w-1 h-3.5 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">What is not included</h2>
              <ul className="space-y-2">
                {[
                  "Legal advice or legal representation",
                  "Case-strength assessment or outcome prediction",
                  "Strategic legal opinion",
                  "Advocacy services",
                  "Law firm services of any kind",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-400">
                    <div className="w-1 h-3.5 bg-gray-200 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Processing timeframes</h2>
              <p className="mb-3">Estimated processing periods begin once all intake completion requirements are satisfied:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-gray-500">
                  <div className="w-1 h-3.5 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-gray-700 font-medium">Standard</strong> — approximately 48 hours</span>
                </li>
                <li className="flex items-start gap-3 text-gray-500">
                  <div className="w-1 h-3.5 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-gray-700 font-medium">Priority</strong> — approximately 24 hours</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-gray-400">Timeframes are estimates only and not guaranteed. Processing begins after intake is complete and payment is confirmed.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Scope</h2>
              <p>Each intake covers one unfair dismissal matter. Separate matters require separate intakes.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Service availability</h2>
              <p>ARCEN Direct is provided on a best-efforts basis. We do not guarantee uninterrupted availability. In the event of service disruption, we will take reasonable steps to notify affected users.</p>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
