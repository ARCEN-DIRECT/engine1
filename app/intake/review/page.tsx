"use client"

import { useRouter } from "next/navigation"
import IntakeLayout from "@/components/direct/IntakeLayout"
import { useCase } from "@/context/CaseContext"

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="flex gap-4 py-2 border-b border-gray-100 last:border-0 text-sm">
      <span className="text-gray-500 w-44 shrink-0">{label}</span>
      <span className="text-gray-900">{value || <span className="text-gray-400 italic">Not provided</span>}</span>
    </div>
  )
}

export default function ReviewPage() {
  const router = useRouter()
  const { state, dispatch } = useCase()
  const { employment_profile: ep, matter: m, chronology, attachments } = state

  function handleConfirm() {
    router.push("/intake/locked")
  }

  return (
    <IntakeLayout step={6} title="Review">
      <div className="space-y-8">
        <section>
          <h2 className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase mb-3">Employment Profile</h2>
          <div className="border border-gray-200 bg-white px-5 py-2">
            <Row label="Position Title" value={ep.position_title} />
            <Row label="Employment Type" value={ep.employment_type} />
            <Row label="Start Date" value={ep.start_date} />
            <Row label="End Date" value={ep.end_date} />
            <Row label="Work State" value={ep.work_state} />
            <Row label="Probation" value={ep.probation ? "Yes" : "No"} />
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase mb-3">Matter</h2>
          <div className="border border-gray-200 bg-white px-5 py-2">
            <Row label="Matter Type" value={m.matter_type} />
            <Row label="Issuing Body" value={m.issuing_body} />
            <Row label="Reference Number" value={m.reference_number} />
            <Row label="Date Received" value={m.date_received} />
            <Row label="Response Due" value={m.response_due_date} />
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase mb-3">
            Chronology ({chronology.length} events)
          </h2>
          <div className="border border-gray-200 bg-white divide-y divide-gray-100">
            {chronology.map((e) => (
              <div key={e.event_id} className="px-5 py-3 text-sm">
                <span className="font-medium text-gray-900">{e.event_date}</span>
                <span className="mx-2 text-gray-300">&mdash;</span>
                <span className="text-[#1E3A8A]">{e.category}</span>
                <p className="text-gray-500 mt-0.5">{e.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase mb-3">
            Attachments ({attachments.length})
          </h2>
          {attachments.length === 0 ? (
            <p className="text-sm text-gray-400 italic">No attachments added.</p>
          ) : (
            <div className="border border-gray-200 bg-white divide-y divide-gray-100">
              {attachments.map((a) => (
                <div key={a.attachment_id} className="px-5 py-3 text-sm flex justify-between">
                  <span className="text-gray-900">{a.file_name}</span>
                  <span className="text-gray-400 text-xs">{a.category}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="pt-4 border-t border-gray-200 flex gap-4">
          <button onClick={() => router.push("/intake/attachments")} className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Back
          </button>
          <button
            onClick={handleConfirm}
            className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] transition-colors"
          >
            Confirm and Lock Case
          </button>
        </div>
      </div>
    </IntakeLayout>
  )
}
