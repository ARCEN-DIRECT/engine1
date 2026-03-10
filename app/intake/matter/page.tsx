"use client"

import { useRouter } from "next/navigation"
import IntakeLayout from "@/components/direct/IntakeLayout"
import { useCase } from "@/context/CaseContext"

export default function MatterPage() {
  const router = useRouter()
  const { state, dispatch } = useCase()
  const form = state.matter

  function update(field: string, value: string | null) {
    dispatch({ type: "SET_MATTER", payload: { [field]: value } })
  }

  const today = new Date().toISOString().split("T")[0]

  function handleContinue() {
    if (!form.date_received || !form.response_due_date) return
    router.push("/intake/payment")
  }

  return (
    <IntakeLayout step={2} title="Matter Details">
      <div className="space-y-6">
        <div className="bg-gray-50 border border-gray-200 px-4 py-3 text-sm text-gray-600 space-y-1">
          <p><span className="font-medium text-gray-800">Matter Type:</span> Unfair Dismissal</p>
          <p><span className="font-medium text-gray-800">Issuing Body:</span> Fair Work Commission (FWC)</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reference Number <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
            placeholder="e.g. U2024/12345"
            value={form.reference_number ?? ""}
            onChange={(e) => update("reference_number", e.target.value || null)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Received</label>
            <input
              type="date"
              max={today}
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
              value={form.date_received}
              onChange={(e) => update("date_received", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Response Due Date</label>
            <input
              type="date"
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
              value={form.response_due_date}
              onChange={(e) => update("response_due_date", e.target.value)}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200 flex gap-4">
          <button
            onClick={() => router.push("/intake/employment")}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleContinue}
            disabled={!form.date_received || !form.response_due_date}
            className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Save and Continue
          </button>
        </div>
      </div>
    </IntakeLayout>
  )
}
