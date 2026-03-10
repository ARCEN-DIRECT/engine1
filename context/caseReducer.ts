import { CaseState } from "./caseTypes"

export type CaseAction =
  | { type: "SET_ID"; payload: string }
  | { type: "SET_EMPLOYMENT"; payload: Partial<CaseState["employment_profile"]> }
  | { type: "SET_MATTER"; payload: Partial<CaseState["matter"]> }
  | { type: "ADD_EVENT"; payload: CaseState["chronology"][number] }
  | { type: "UPDATE_EVENT"; payload: CaseState["chronology"][number] }
  | { type: "REMOVE_EVENT"; payload: string }
  | { type: "ADD_ATTACHMENT"; payload: CaseState["attachments"][number] }
  | { type: "LOCK_CASE"; payload: { locked_at: string } }
  | { type: "SET_STATUS"; payload: CaseState["status"] }
  | { type: "RESET" }

export const initialCaseState: CaseState = {
  id: null,
  status: "DRAFT",
  employment_profile: {
    position_title: "",
    employment_type: "",
    start_date: "",
    end_date: null,
    probation: false,
    work_state: "",
  },
  matter: {
    matter_type: "UNFAIR_DISMISSAL",
    issuing_body: "FWC",
    reference_number: null,
    date_received: "",
    response_due_date: "",
  },
  chronology: [],
  attachments: [],
  locked_at: null,
}

export function caseReducer(state: CaseState, action: CaseAction): CaseState {
  if (state.status === "LOCKED" && action.type !== "SET_STATUS") {
    return state
  }

  switch (action.type) {
    case "SET_ID":
      return { ...state, id: action.payload }

    case "SET_EMPLOYMENT":
      return {
        ...state,
        employment_profile: { ...state.employment_profile, ...action.payload },
      }

    case "SET_MATTER":
      return {
        ...state,
        matter: { ...state.matter, ...action.payload },
      }

    case "ADD_EVENT":
      if (state.chronology.length >= 30) return state
      return { ...state, chronology: [...state.chronology, action.payload] }

    case "UPDATE_EVENT":
      return {
        ...state,
        chronology: state.chronology.map((e) =>
          e.event_id === action.payload.event_id ? action.payload : e
        ),
      }

    case "REMOVE_EVENT":
      return {
        ...state,
        chronology: state.chronology.filter((e) => e.event_id !== action.payload),
      }

    case "ADD_ATTACHMENT":
      return { ...state, attachments: [...state.attachments, action.payload] }

    case "LOCK_CASE":
      return { ...state, status: "LOCKED", locked_at: action.payload.locked_at }

    case "SET_STATUS":
      return { ...state, status: action.payload }

    case "RESET":
      return initialCaseState

    default:
      return state
  }
}
