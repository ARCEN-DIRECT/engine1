export default function Hero() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="text-[#1E3A8A] font-semibold text-sm tracking-widest uppercase">
            ARCEN Direct
          </span>
        </div>
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Formal Workplace Claim Received.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed">
          ARCEN Direct provides a structured compliance processing environment for the preparation of employer response materials relating to unfair dismissal matters.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="/intake"
            className="inline-block bg-[#1E3A8A] text-white px-8 py-4 text-base font-medium hover:bg-[#1e3070] transition-colors"
          >
            Commence Structured Intake
          </a>
          <a
            href="#how-it-works"
            className="text-[#1E3A8A] text-base font-medium underline underline-offset-4 hover:text-[#1e3070] transition-colors"
          >
            How It Works
          </a>
        </div>
      </div>
    </section>
  );
}
