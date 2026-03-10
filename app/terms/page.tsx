import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = { title: "Terms of Use — ARCEN Direct" }

export default function TermsPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />
      <section className="px-8 pt-20 pb-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-[#1E3A8A] mb-8 font-medium">ARCEN DIRECT</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-12">Terms of Use</h1>
          <div className="max-w-2xl space-y-8 text-sm text-gray-600 leading-relaxed">
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">1. Service description</h2>
              <p>ARCEN Direct provides structured documentation intake and administrative processing infrastructure for employer-side unfair dismissal matters. ARCEN Direct is not a law firm and does not provide legal advice, legal representation, or legal services of any kind.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">2. Eligibility</h2>
              <p>ARCEN Direct is available to employers, businesses, and authorised employer-side representatives. Use by employees, employee-side representatives, or persons seeking employee-side assistance is not supported and outside the intended scope of this service.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">3. No legal advice</h2>
              <p>Nothing produced, generated, structured, or output by ARCEN Direct constitutes legal advice. All output is administrative documentation infrastructure only. You are responsible for obtaining independent legal advice if required.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">4. Accuracy of information</h2>
              <p>You are responsible for the accuracy, completeness, and truthfulness of all information submitted during intake. ARCEN Direct structures and organises the information you provide. It does not verify, validate, or assess the legal merits of your matter.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">5. Acceptable use</h2>
              <p>You agree to use ARCEN Direct only for its stated purpose — employer-side unfair dismissal response documentation. Misuse, abuse, fraud, or use outside its intended scope may result in suspension or cancellation without refund.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">6. Limitation of liability</h2>
              <p>ARCEN Direct is provided as-is. To the maximum extent permitted by law, ARCEN Direct excludes all liability for any loss, damage, or outcome arising from your use of this service or reliance on its output.</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-800 mb-3">7. Changes</h2>
              <p>These terms may be updated. Continued use of ARCEN Direct after changes constitutes acceptance of the updated terms.</p>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
