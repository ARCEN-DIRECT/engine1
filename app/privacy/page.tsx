import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export const metadata = { title: "Privacy Policy — ARCEN Direct" }

export default function PrivacyPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />
      <section className="px-8 pt-20 pb-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-[#1E3A8A] mb-8 font-medium">ARCEN DIRECT</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-12">Privacy Policy</h1>
          <div className="max-w-2xl space-y-6 text-sm text-gray-600 leading-relaxed">
            <p>ARCEN Direct collects and handles information required to provide structured documentation processing services.</p>
            <div>
              <p className="font-semibold text-gray-800 mb-3">This may include:</p>
              <ul className="space-y-2 pl-0">
                {["Account and contact information", "Employer and matter details", "Employment information", "Chronology entries", "Uploaded documents", "Payment-related records", "Technical usage information"].map(i => (
                  <li key={i} className="flex items-start gap-3 text-gray-500">
                    <div className="w-1 h-3.5 bg-gray-200 flex-shrink-0 mt-0.5" />{i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-3">This information is used to:</p>
              <ul className="space-y-2">
                {["Provide ARCEN Direct services", "Manage intake and workflow", "Generate previews", "Support payment processing", "Maintain audit and security records", "Prepare matters for downstream transfer processing where applicable"].map(i => (
                  <li key={i} className="flex items-start gap-3 text-gray-500">
                    <div className="w-1 h-3.5 bg-gray-200 flex-shrink-0 mt-0.5" />{i}
                  </li>
                ))}
              </ul>
            </div>
            <p>ARCEN Direct takes reasonable steps to protect information through controlled access, storage systems, and supporting service providers used to operate the platform.</p>
            <p>Information may be disclosed to service providers and downstream infrastructure where reasonably necessary to operate the service.</p>
            <p>Information may be retained for operational, compliance, audit, and service continuity purposes.</p>
            <p>For privacy-related enquiries, contact ARCEN Direct through the <a href="/contact" className="text-[#1E3A8A] underline underline-offset-4 hover:opacity-70">Contact page</a>.</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
