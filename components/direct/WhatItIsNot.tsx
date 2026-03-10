const notPoints = [
  "A law firm",
  "A provider of legal advice",
  "A representation service",
  "A system that predicts outcomes",
  "A substitute for professional legal counsel",
];

export default function WhatItIsNot() {
  return (
    <section className="bg-gray-50 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-10">ARCEN Direct is not:</h2>
        <ul className="space-y-4 mb-10">
          {notPoints.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
              <span className="text-gray-600 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-700 font-medium">
          ARCEN Direct structures information.{" "}
          <span className="text-gray-500 font-normal">It does not interpret it.</span>
        </p>
        <p className="text-gray-500 text-sm mt-2">
          This is legally important and psychologically reassuring.
        </p>
      </div>
    </section>
  );
}
