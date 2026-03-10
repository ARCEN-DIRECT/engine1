import Link from "next/link"

export default function SiteNav() {
  return (
    <header className="border-b border-gray-100 px-8 py-5">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1E3A8A]">ARCEN</span>
          <span className="text-xs text-gray-400 tracking-widest uppercase">Direct</span>
        </Link>
        <nav className="flex items-center gap-8">
          <Link href="/how-it-works" className="hidden md:block text-xs tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors">How It Works</Link>
          <Link href="/pricing" className="hidden md:block text-xs tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors">Pricing</Link>
          <Link
            href="/start"
            className="text-xs tracking-widest uppercase text-[#1E3A8A] font-medium hover:opacity-70 transition-opacity"
          >
            Start Intake
          </Link>
        </nav>
      </div>
    </header>
  )
}
