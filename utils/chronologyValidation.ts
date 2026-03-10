import { ChronologyEvent } from "@/context/caseTypes"

export function validateChronology(events: ChronologyEvent[]): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (events.length === 0) {
    errors.push("At least one event is required.")
  }

  if (events.length > 30) {
    errors.push("Maximum of 30 events allowed.")
  }

  const terminationCount = events.filter((e) => e.category === "TERMINATION").length

  if (terminationCount !== 1) {
    errors.push("Exactly one TERMINATION event is required.")
  }

  const today = new Date()

  for (const event of events) {
    if (new Date(event.event_date) > today) {
      errors.push("Event dates cannot be in the future.")
      break
    }
    if (event.summary.length > 300) {
      errors.push("Event summary exceeds 300 characters.")
      break
    }
  }

  return { valid: errors.length === 0, errors }
}
