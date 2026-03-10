import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = { title: "Refund Policy — ARCEN Direct" }

export default function RefundPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />
      <section className="px-8 pt-20 pb-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-[#1E3A8A] mb-8 font-medium">ARCEN DIRECT</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-12">Refund Policy</h1>
          <div className="max-w-2xl space-y-8 text-sm text-gray-600 leading-relaxed">
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Before processing begins</h2>
              <p>If you have completed payment but processing has not commenced, you may request a refund by contacting ARCEN Direct. Requests are assessed on a case-by-case basis.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">After processing begins</h2>
              <p>Once processing has commenced, refunds are not available. Processing is considered commenced when your intake has been accepted and the matter package has entered the structured review pipeline.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Service delivery</h2>
              <p>ARCEN Direct delivers administrative documentation infrastructure only. Refunds are not available on the basis of outcome, legal result, or dissatisfaction with the downstream handling of materials by external parties.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">Technical failures</h2>
              <p>If ARCEN Direct fails to deliver the service due to a technical fault on our part, we will work to resolve the issue or provide an appropriate remedy including a refund where applicable.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">How to request a refund</h2>
              <p>
                Submit your request through the{" "}
                <a href="/contact" className="text-[#1E3A8A] underline underline-offset-4 hover:opacity-70">
                  Contact page
                </a>{" "}
                with your matter reference, payment details, and the reason for your request.
              </p>
            </div>
            <div className="border border-gray-100 bg-gray-50 p-5">
              <p className="text-xs text-gray-500 leading-relaxed">
                Nothing in this refund policy limits any rights you may have under applicable Australian consumer law. Where statutory rights apply, this policy operates in addition to, not instead of, those rights.
              </p>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
