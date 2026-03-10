import Link from "next/link"

export default function SiteFooter() {
  return (
    <footer className="border-t border-gray-100 px-8 py-12 mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#1E3A8A]">ARCEN</span>
              <span className="text-xs text-gray-400 tracking-widest uppercase">Direct</span>
            </div>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
              Administrative documentation infrastructure only. Not legal advice or legal representation.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/privacy" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Website Terms</Link>
            <Link href="/service-terms" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Service Terms</Link>
            <Link href="/refund" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Refund / Cancellation</Link>
            <Link href="/contact" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
