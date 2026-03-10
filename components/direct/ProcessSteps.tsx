const steps = [
  {
    number: "1",
    title: "Enter your matter details",
    body: "Provide key information about the employment matter and relevant dates.",
  },
  {
    number: "2",
    title: "Build a structured chronology",
    body: "Record events in a clear, time-ordered format with controlled categorisation.",
  },
  {
    number: "3",
    title: "Review and confirm",
    body: "Validate your information before finalisation.",
  },
  {
    number: "4",
    title: "Generate your structured submission",
    body: "Produce a formatted response document ready for filing or further review.",
  },
];

export default function ProcessSteps() {
  return (
    <section id="how-it-works" className="bg-white py-24 px-6 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-16">What happens next</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-5">
              <span className="text-[#1E3A8A] text-3xl font-bold leading-none mt-1 select-none w-8 shrink-0">
                {step.number}
              </span>
              <div>
                <p className="text-gray-900 font-semibold mb-2">{step.title}</p>
                <p className="text-gray-500 leading-relaxed text-sm">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
