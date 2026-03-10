"use client"

import React, { createContext, useReducer, useContext } from "react"
import { caseReducer, initialCaseState, CaseAction } from "./caseReducer"
import { CaseState } from "./caseTypes"

type CaseContextType = {
  state: CaseState
  dispatch: React.Dispatch<CaseAction>
}

const CaseContext = createContext<CaseContextType | undefined>(undefined)

export function CaseProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(caseReducer, initialCaseState)

  return (
    <CaseContext.Provider value={{ state, dispatch }}>
      {children}
    </CaseContext.Provider>
  )
}

export function useCase() {
  const context = useContext(CaseContext)
  if (!context) {
    throw new Error("useCase must be used within CaseProvider")
  }
  return context
}
