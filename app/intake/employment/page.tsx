"use client"

import { useRouter } from "next/navigation"
import IntakeLayout from "@/components/direct/IntakeLayout"
import { useCase } from "@/context/CaseContext"

const EMPLOYMENT_TYPES = ["FULL_TIME", "PART_TIME", "CASUAL", "CONTRACT"] as const
const STATES = ["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"] as const

export default function EmploymentPage() {
  const router = useRouter()
  const { state, dispatch } = useCase()
  const form = state.employment_profile

  function update(field: string, value: string | boolean | null) {
    dispatch({ type: "SET_EMPLOYMENT", payload: { [field]: value } })
  }

  function handleContinue() {
    if (!form.position_title || !form.employment_type || !form.start_date || !form.work_state) return
    router.push("/intake/matter")
  }

  return (
    <IntakeLayout step={1} title="Employment Profile">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Position Title</label>
          <input
            className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
            placeholder="e.g. Senior Operations Manager"
            value={form.position_title}
            onChange={(e) => update("position_title", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label>
          <select
            className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A] bg-white"
            value={form.employment_type}
            onChange={(e) => update("employment_type", e.target.value)}
          >
            <option value="">Select type</option>
            {EMPLOYMENT_TYPES.map((t) => (
              <option key={t} value={t}>{t.replace("_", " ")}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
              value={form.start_date}
              onChange={(e) => update("start_date", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
              value={form.end_date ?? ""}
              onChange={(e) => update("end_date", e.target.value || null)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Work State</label>
          <select
            className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A] bg-white"
            value={form.work_state}
            onChange={(e) => update("work_state", e.target.value)}
          >
            <option value="">Select state</option>
            {STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input
            id="probation"
            type="checkbox"
            className="w-4 h-4 accent-[#1E3A8A]"
            checked={form.probation}
            onChange={(e) => update("probation", e.target.checked)}
          />
          <label htmlFor="probation" className="text-sm text-gray-700">
            Employee was on probation
          </label>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={handleContinue}
            disabled={!form.position_title || !form.employment_type || !form.start_date || !form.work_state}
            className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Save and Continue
          </button>
        </div>
      </div>
    </IntakeLayout>
  )
}
