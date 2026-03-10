"use client"

import { useRouter } from "next/navigation"
import IntakeLayout from "@/components/direct/IntakeLayout"
import { useCase } from "@/context/CaseContext"

const ATTACHMENT_CATEGORIES = ["CONTRACT", "WARNING_LETTER", "TERMINATION_LETTER", "OTHER"] as const

export default function AttachmentsPage() {
  const router = useRouter()
  const { state, dispatch } = useCase()

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async () => {
      const buffer = reader.result as ArrayBuffer
      const hashBuffer = await crypto.subtle.digest("SHA-256", buffer)
      const hashArray = Array.from(new Uint8Array(hashBuffer))
      const hash = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")

      const category = (e.target.dataset.category ?? "OTHER") as typeof ATTACHMENT_CATEGORIES[number]

      dispatch({
        type: "ADD_ATTACHMENT",
        payload: {
          attachment_id: crypto.randomUUID(),
          event_id: null,
          category,
          file_hash: hash,
          file_name: file.name,
        },
      })
    }
    reader.readAsArrayBuffer(file)
    e.target.value = ""
  }

  return (
    <IntakeLayout step={5} title="Documentation">
      <div className="space-y-8">
        <p className="text-sm text-gray-500">
          Attach relevant documents. Files are hashed client-side; only the hash and filename are transmitted.
        </p>

        <div className="space-y-4">
          {ATTACHMENT_CATEGORIES.map((cat) => {
            const existing = state.attachments.filter((a) => a.category === cat)
            return (
              <div key={cat} className="border border-gray-200 bg-white px-5 py-4 space-y-2">
                <p className="text-sm font-medium text-gray-800">{cat.replace("_", " ")}</p>
                {existing.length > 0 && (
                  <ul className="text-xs text-gray-500 space-y-0.5">
                    {existing.map((a) => (
                      <li key={a.attachment_id}>{a.file_name}</li>
                    ))}
                  </ul>
                )}
                <label className="inline-block cursor-pointer text-xs text-[#1E3A8A] underline underline-offset-2 hover:text-[#1e3070]">
                  + Attach file
                  <input
                    type="file"
                    className="hidden"
                    data-category={cat}
                    onChange={handleFile}
                  />
                </label>
              </div>
            )
          })}
        </div>

        <div className="pt-4 border-t border-gray-200 flex gap-4">
          <button onClick={() => router.push("/intake/chronology")} className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Back
          </button>
          <button
            onClick={() => router.push("/intake/review")}
            className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] transition-colors"
          >
            Save and Continue
          </button>
        </div>
      </div>
    </IntakeLayout>
  )
}
