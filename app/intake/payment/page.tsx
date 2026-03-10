"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import IntakeLayout from "@/components/direct/IntakeLayout"
import { useCase } from "@/context/CaseContext"

function PaymentContent() {
  const router = useRouter()
  const params = useSearchParams()
  const { state, dispatch } = useCase()
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState("")
  const [priority, setPriority] = useState(false)

  const success = params.get("success") === "true"
  const canceled = params.get("canceled") === "true"

  const basePrice = 880
  const priorityAddon = 290
  const totalPrice = basePrice + (priority ? priorityAddon : 0)

  useEffect(() => {
    if (success) {
      dispatch({ type: "SET_STATUS", payload: "ACTIVE" })
    }
  }, [success])

  if (state.status === "LOCKED" || state.status === "TRANSFERRED") {
    router.push("/intake/locked")
    return null
  }

  async function handleCheckout() {
    if (!state.id) {
      setError("Case ID not found. Please restart the intake process.")
      return
    }
    setProcessing(true)
    setError("")
    try {
      const api = process.env.NEXT_PUBLIC_DIRECT_API ?? ""
      const token = typeof window !== "undefined" ? localStorage.getItem("arcen_jwt") : null
      const res = await fetch(`${api}/create-checkout-session`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ caseId: state.id, priority }),
      })
      if (!res.ok) throw new Error("Checkout session failed")
      const data = await res.json()
      window.location.href = data.url
    } catch {
      setError("Could not initiate payment. Please try again.")
      setProcessing(false)
    }
  }

  if (success) {
    return (
      <IntakeLayout step={3} title="Payment">
        <div className="space-y-6 max-w-sm">
          <div className="bg-green-50 border border-green-200 px-5 py-4 text-sm text-green-800">
            <p className="font-medium mb-1">Payment confirmed.</p>
            <p>Your case is now active. Proceed to build your chronology.</p>
          </div>
          <button
            onClick={() => router.push("/intake/chronology")}
            className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] transition-colors"
          >
            Continue to Chronology
          </button>
        </div>
      </IntakeLayout>
    )
  }

  return (
    <IntakeLayout step={3} title="Payment">
      <div className="space-y-8">
        <div className="max-w-md space-y-4">

          {/* Standard tier */}
          <div
            onClick={() => setPriority(false)}
            className={`border p-6 cursor-pointer transition-colors ${!priority ? "border-[#1E3A8A] bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase mb-1">Standard</p>
                <p className="text-2xl font-bold text-gray-900">$880 <span className="text-sm font-normal text-gray-500">AUD</span></p>
                <p className="text-sm text-gray-500 mt-1">Completed within 48 hours</p>
              </div>
              <div className={`w-4 h-4 rounded-full border-2 mt-1 flex-shrink-0 ${!priority ? "border-[#1E3A8A] bg-[#1E3A8A]" : "border-gray-300"}`} />
            </div>
            <ul className="text-sm text-gray-600 space-y-1 mt-4">
              <li>Structured employer response</li>
              <li>Deterministic chronology formatting</li>
              <li>Transfer to Standard processing</li>
            </ul>
          </div>

          {/* Priority tier */}
          <div
            onClick={() => setPriority(true)}
            className={`border p-6 cursor-pointer transition-colors ${priority ? "border-[#1E3A8A] bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase mb-1">Priority</p>
                <p className="text-2xl font-bold text-gray-900">$1,170 <span className="text-sm font-normal text-gray-500">AUD</span></p>
                <p className="text-sm text-gray-500 mt-1">$880 + $290 booster — within 24 hours</p>
              </div>
              <div className={`w-4 h-4 rounded-full border-2 mt-1 flex-shrink-0 ${priority ? "border-[#1E3A8A] bg-[#1E3A8A]" : "border-gray-300"}`} />
            </div>
            <ul className="text-sm text-gray-600 space-y-1 mt-4">
              <li>Everything in Standard</li>
              <li>Expedited review queue</li>
              <li>Response ready within 24 hours</li>
            </ul>
          </div>
        </div>

        <div className="max-w-md border border-gray-100 bg-gray-50 px-5 py-4 flex items-center justify-between">
          <span className="text-sm text-gray-600">Total</span>
          <span className="text-lg font-bold text-gray-900">${totalPrice.toLocaleString()} AUD</span>
        </div>

        {canceled && !error && (
          <p className="text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 px-3 py-2 max-w-md">
            Payment was canceled. You can try again when ready.
          </p>
        )}

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          onClick={handleCheckout}
          disabled={processing}
          className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {processing ? "Redirecting to payment..." : `Proceed to Secure Payment — $${totalPrice.toLocaleString()} AUD`}
        </button>

        <p className="text-xs text-gray-400 max-w-sm">
          Payment is processed securely via Stripe. You will be redirected to complete payment, then returned here.
        </p>

        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={() => router.push("/intake/matter")}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Back to Matter Details
          </button>
        </div>
      </div>
    </IntakeLayout>
  )
}

export default function PaymentPage() {
  return (
    <Suspense>
      <PaymentContent />
    </Suspense>
  )
}
