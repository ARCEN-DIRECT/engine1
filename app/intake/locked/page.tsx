"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import IntakeLayout from "@/components/direct/IntakeLayout"
import { useCase } from "@/context/CaseContext"

export default function LockedPage() {
  const router = useRouter()
  const { state, dispatch } = useCase()
  const [locking, setLocking] = useState(false)
  const [transferStatus, setTransferStatus] = useState<"idle" | "success" | "failed">("idle")
  const [standardCaseId, setStandardCaseId] = useState<string | null>(null)
  const [error, setError] = useState("")

  const isAlreadyLocked = state.status === "LOCKED" || state.status === "TRANSFERRED"

  async function handleLock() {
    setLocking(true)
    setError("")
    const lockedAt = new Date().toISOString()

    dispatch({ type: "LOCK_CASE", payload: { locked_at: lockedAt } })

    try {
      const api = process.env.NEXT_PUBLIC_DIRECT_API ?? ""
      const caseId = state.id ?? "DEMO"

      const token = typeof window !== "undefined" ? localStorage.getItem("arcen_jwt") : null
      const res = await fetch(`${api}/cases/${caseId}/lock`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ locked_at: lockedAt }),
      })

      if (res.ok) {
        const data = await res.json()
        setStandardCaseId(data.standard_case_id ?? null)
        setTransferStatus("success")
        dispatch({ type: "SET_STATUS", payload: "TRANSFERRED" })
      } else {
        setTransferStatus("failed")
        setError("Transfer to Standard failed. Your case is locked. Contact support.")
      }
    } catch {
      setTransferStatus("failed")
      setError("Network error during transfer. Your case is locked. Contact support.")
    } finally {
      setLocking(false)
    }
  }

  return (
    <IntakeLayout step={7} title="Finalize & Lock">
      <div className="space-y-8 max-w-xl">
        {!isAlreadyLocked ? (
          <>
            <div className="bg-yellow-50 border border-yellow-200 px-5 py-4 text-sm text-yellow-800">
              <p className="font-medium mb-1">This action is irreversible.</p>
              <p>Once you lock this case, no further edits are permitted. Your submission will be transferred to Standard processing immediately.</p>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              onClick={handleLock}
              disabled={locking}
              className="bg-[#1E3A8A] text-white px-8 py-3 text-sm font-medium hover:bg-[#1e3070] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {locking ? "Locking..." : "Finalize & Lock Case"}
            </button>
          </>
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-50 border border-gray-200 px-6 py-5 space-y-3">
              <p className="text-xs font-semibold text-[#1E3A8A] tracking-widest uppercase">Case Locked</p>
              <div className="text-sm space-y-2">
                <div className="flex gap-4">
                  <span className="text-gray-500 w-36">Case ID</span>
                  <span className="text-gray-900 font-mono text-xs">{state.id ?? "N/A"}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-500 w-36">Locked At</span>
                  <span className="text-gray-900">{state.locked_at ?? "—"}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-gray-500 w-36">Transfer Status</span>
                  <span className={transferStatus === "success" ? "text-green-700" : transferStatus === "failed" ? "text-red-600" : "text-gray-400"}>
                    {transferStatus === "success" ? "Transferred" : transferStatus === "failed" ? "Transfer Failed" : "Pending"}
                  </span>
                </div>
                {standardCaseId && (
                  <div className="flex gap-4">
                    <span className="text-gray-500 w-36">Standard Case ID</span>
                    <span className="text-gray-900 font-mono text-xs">{standardCaseId}</span>
                  </div>
                )}
              </div>
            </div>

            <p className="text-sm text-gray-500">
              This case is now locked. No further edits are possible. Retain your Case ID for reference.
            </p>
          </div>
        )}
      </div>
    </IntakeLayout>
  )
}
