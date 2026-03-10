import StepIndicator from "./StepIndicator"

export default function IntakeLayout({
  step,
  title,
  children,
}: {
  step: number
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#1E3A8A] tracking-widest uppercase">
              ARCEN Direct
            </span>
            <span className="text-xs text-gray-400">Private Compliance Processing</span>
          </div>
          <StepIndicator current={step} />
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">{title}</h1>
        {children}
      </main>
    </div>
  )
}
