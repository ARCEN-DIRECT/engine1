const STEPS = [
  { num: 1, label: "Employment" },
  { num: 2, label: "Matter" },
  { num: 3, label: "Payment" },
  { num: 4, label: "Chronology" },
  { num: 5, label: "Attachments" },
  { num: 6, label: "Review" },
  { num: 7, label: "Lock" },
]

export default function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0">
      {STEPS.map((step, i) => {
        const done = current > step.num
        const active = current === step.num
        return (
          <div key={step.num} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border
                  ${active ? "bg-[#1E3A8A] text-white border-[#1E3A8A]" : done ? "bg-gray-300 text-gray-600 border-gray-300" : "bg-white text-gray-400 border-gray-300"}`}
              >
                {done ? "✓" : step.num}
              </div>
              <span
                className={`text-[10px] whitespace-nowrap hidden sm:block ${active ? "text-[#1E3A8A] font-medium" : "text-gray-400"}`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-8 h-px mb-4 ${done ? "bg-gray-300" : "bg-gray-200"}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
