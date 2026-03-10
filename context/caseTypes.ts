export type EmploymentProfile = {
  position_title: string
  employment_type: "FULL_TIME" | "PART_TIME" | "CASUAL" | "CONTRACT" | ""
  start_date: string
  end_date: string | null
  probation: boolean
  work_state: "NSW" | "VIC" | "QLD" | "WA" | "SA" | "TAS" | "ACT" | "NT" | ""
}

export type Matter = {
  matter_type: "UNFAIR_DISMISSAL"
  issuing_body: "FWC"
  reference_number: string | null
  date_received: string
  response_due_date: string
}

export type ChronologyEvent = {
  event_id: string
  event_date: string
  category:
    | "EMPLOYMENT_START"
    | "PERFORMANCE_ISSUE"
    | "WARNING_ISSUED"
    | "COMPLAINT_RAISED"
    | "INVESTIGATION"
    | "MEETING_HELD"
    | "TERMINATION"
    | "OTHER"
  summary: string
}

export type Attachment = {
  attachment_id: string
  event_id: string | null
  category: "CONTRACT" | "WARNING_LETTER" | "TERMINATION_LETTER" | "OTHER"
  file_hash: string
  file_name: string
}

export type CaseStatus =
  | "DRAFT"
  | "PAYMENT_PENDING"
  | "ACTIVE"
  | "LOCKED"
  | "TRANSFERRED"
  | "COMPLETE"

export type CaseState = {
  id: string | null
  status: CaseStatus
  employment_profile: EmploymentProfile
  matter: Matter
  chronology: ChronologyEvent[]
  attachments: Attachment[]
  locked_at: string | null
}
