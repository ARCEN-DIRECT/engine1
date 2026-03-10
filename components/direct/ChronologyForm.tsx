"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { v4 as uuidv4 } from "uuid"
import { useCase } from "@/context/CaseContext"
import { validateChronology } from "@/utils/chronologyValidation"
import type { ChronologyEvent } from "@/context/caseTypes"
import IntakeLayout from "./IntakeLayout"

const CATEGORIES = [
  "EMPLOYMENT_START",
  "PERFORMANCE_ISSUE",
  "WARNING_ISSUED",
  "COMPLAINT_RAISED",
  "INVESTIGATION",
  "MEETING_HELD",
  "TERMINATION",
  "OTHER",
] as const
const MAX_EVENTS = 30
const MAX_SUMMARY = 300

export default function ChronologyForm() {
  const router = useRouter()
  const { state, dispatch } = useCase()
  const [error, setError] = useState<string | null>(null)
  const today = new Date().toISOString().split("T")[0]

  const terminationCount = state.chronology.filter((e) => e.category === "TERMINATION").length

  function addEvent() {
    if (state.chronology.length >= MAX_EVENTS) {
      setError("Maximum of 30 events allowed.")
      return
    }
    dispatch({
      type: "ADD_EVENT",
      payload: {
        event_id: uuidv4(),
        event_date: "",
        category: "OTHER",
        summary: "",
      },
    })
  }

  function updateEvent(id: string, field: string, value: string) {
    const event = state.chronology.find((e) => e.event_id === id)
    if (!event) return
    dispatch({ type: "UPDATE_EVENT", payload: { ...event, [field]: value } })
  }

  function removeEvent(id: string) {
    dispatch({ type: "REMOVE_EVENT", payload: id })
    setError(null)
  }

  function handleContinue() {
    const result = validateChronology(state.chronology)
    if (!result.valid) {
      setError(result.errors[0])
      return
    }
    setError(null)
    router.push("/intake/attachments")
  }

  return (
    <IntakeLayout step={4} title="Chronology of Events">
      <div className="space-y-6">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{state.chronology.length}/{MAX_EVENTS} events</span>
          <span className={terminationCount === 1 ? "text-green-700" : "text-gray-400"}>
            {terminationCount === 1 ? "1 TERMINATION — required" : "TERMINATION required"}
          </span>
        </div>

        {state.chronology.map((event) => (
          <div key={event.event_id} className="border border-gray-200 bg-white p-5 space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Date</label>
                <input
                  type="date"
                  max={today}
                  className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A]"
                  value={event.event_date}
                  onChange={(e) => updateEvent(event.event_id, "event_date", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Category</label>
                <select
                  className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A] bg-white"
                  value={event.category}
                  onChange={(e) => updateEvent(event.event_id, "category", e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Summary <span className="text-gray-400">({event.summary.length}/{MAX_SUMMARY})</span>
              </label>
              <textarea
                rows={2}
                maxLength={MAX_SUMMARY}
                className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-[#1E3A8A] resize-none"
                value={event.summary}
                onChange={(e) => updateEvent(event.event_id, "summary", e.target.value)}
              />
            </div>

            <button
              onClick={() => removeEvent(event.event_id)}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              Remove Event
            </button>
          </div>
        ))}

        {state.chronology.length < MAX_EVENTS && (
          <button
            onClick={addEvent}
            className="border border-dashed border-gray-300 w-full py-3 text-sm text-gray-500 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors"
          >
            + Add Event
          </button>
        )}

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="pt-4 border-t border-gray-200 flex gap-4">
          <button
            onClick={() => router.push("/intake/payment")}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleContinue}
            className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] transition-colors"
          >
            Save and Continue
          </button>
        </div>
      </div>
    </IntakeLayout>
  )
}
