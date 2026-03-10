"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Who is this for?",
    a: "Employers responding to employment-related claims or disputes.",
  },
  {
    q: "Can I edit after payment?",
    a: "Editing is allowed prior to final confirmation and locking.",
  },
  {
    q: "Does ARCEN give legal advice?",
    a: "No. ARCEN Direct structures and formats information only.",
  },
  {
    q: "Is my information secure?",
    a: "Yes. All submissions are processed within a controlled infrastructure environment.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-gray-50 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-12">Frequently Asked Questions</h2>
        <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
          {faqs.map((item, i) => (
            <div key={i}>
              <button
                className="w-full flex justify-between items-center py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-gray-900 font-medium">{item.q}</span>
                <span className="text-[#1E3A8A] text-xl leading-none ml-4 shrink-0">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p className="pb-5 text-gray-500 leading-relaxed text-sm">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
