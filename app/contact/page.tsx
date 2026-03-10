"use client"

import { useState } from "react"
import SiteNav from "@/components/site/SiteNav"
import SiteFooter from "@/components/site/SiteFooter"

export default function ContactPage() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("sending")
    setErrorMsg("")

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? ""}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
        }
      )
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.")
        setStatus("error")
      } else {
        setStatus("sent")
      }
    } catch {
      setErrorMsg("Could not send your enquiry. Please try again.")
      setStatus("error")
    }
  }

  return (
    <main className="bg-white text-gray-900 antialiased">
      <SiteNav />
      <section className="px-8 pt-20 pb-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-[#1E3A8A] mb-8 font-medium">ARCEN DIRECT</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact</h1>
          <p className="text-sm text-gray-500 max-w-xl leading-relaxed">
            For enquiries about your intake, service access, billing, or refund requests.
          </p>
        </div>
      </section>

      <section className="px-8 py-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 mb-6">What to include</h2>
            <ul className="space-y-3">
              {[
                "Your matter reference number (if available)",
                "The email address used at intake",
                "A clear description of your enquiry",
                "Payment reference (for billing or refund requests)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-500">
                  <div className="w-1 h-3.5 bg-[#1E3A8A] flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gray-900 mb-6">Enquiry types handled</h2>
            <ul className="space-y-3">
              {[
                "Intake access or progress questions",
                "Technical issues",
                "Billing and payment enquiries",
                "Refund requests",
                "Privacy and data enquiries",
                "General service questions",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-500">
                  <div className="w-1 h-3.5 bg-gray-200 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="max-w-md">
            <h2 className="text-sm font-semibold text-gray-900 mb-2">Send an enquiry</h2>
            <p className="text-xs text-gray-400 mb-6">
              ARCEN Direct does not provide legal advice. For legal questions, please consult independent legal counsel.
            </p>

            {status === "sent" ? (
              <div className="border border-gray-100 bg-gray-50 px-5 py-6">
                <p className="text-sm font-semibold text-gray-800 mb-1">Enquiry received</p>
                <p className="text-sm text-gray-500">
                  Your message has been delivered. We will respond to the email address you provided.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wide font-medium">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    value={fields.name}
                    onChange={(e) => setFields({ ...fields, name: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#1E3A8A] transition-colors bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wide font-medium">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={fields.email}
                    onChange={(e) => setFields({ ...fields, email: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#1E3A8A] transition-colors bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 uppercase tracking-wide font-medium">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={fields.message}
                    onChange={(e) => setFields({ ...fields, message: e.target.value })}
                    className="w-full border border-gray-200 px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#1E3A8A] transition-colors bg-white resize-none"
                  />
                </div>
                {status === "error" && (
                  <p className="text-xs text-red-600">{errorMsg}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-[#1E3A8A] text-white px-8 py-3 text-sm tracking-wide hover:bg-[#1e3070] transition-colors disabled:opacity-50"
                >
                  {status === "sending" ? "Sending…" : "Send Enquiry"}
                </button>
              </form>
            )}

            <p className="text-xs text-gray-400 mt-6">
              Or email directly:{" "}
              <a
                href="mailto:support@arcendirect.com.au"
                className="text-[#1E3A8A] underline underline-offset-4 hover:opacity-70"
              >
                support@arcendirect.com.au
              </a>
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
