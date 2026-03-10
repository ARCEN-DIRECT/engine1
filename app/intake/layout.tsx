import { CaseProvider } from "@/context/CaseContext"

export default function IntakeRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <CaseProvider>
      {children}
    </CaseProvider>
  )
}
