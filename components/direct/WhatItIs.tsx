const points = [
  "A structured documentation system for employer responses",
  "Deterministic formatting and validation",
  "Chronology-based matter organisation",
  "Controlled submission generation",
  "Designed for employment dispute contexts",
];

export default function WhatItIs() {
  return (
    <section className="bg-white py-24 px-6 border-t border-gray-100">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">What ARCEN Direct Is</h2>
        </div>
        <ul className="space-y-4">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E3A8A] shrink-0" />
              <span className="text-gray-600 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
