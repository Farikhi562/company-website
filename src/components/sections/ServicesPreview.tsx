import Link from 'next/link'
import { SERVICES } from '@/lib/data'

// Show only 6 services on homepage
const preview = SERVICES.slice(0, 6)

export default function ServicesPreview() {
  return (
    <section className="py-24 bg-[#04080f] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Services
            </p>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight tracking-tight">
              What we can build
              <br />
              <span className="text-slate-500">for you.</span>
            </h2>
            <p className="text-slate-500 text-sm mt-4 max-w-sm leading-relaxed">
              Practical builds for UMKM, creators, and early-stage businesses.
              No fluff, no overengineering. Just clean, fast output.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-teal-500 hover:text-teal-400 font-medium transition-colors shrink-0"
          >
            See all services
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {preview.map((service, i) => (
            <div key={service.name} className="card-dark rounded-xl p-5 group">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display font-semibold text-white text-sm pr-4">{service.name}</h3>
                <span className="number-accent text-xs shrink-0">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/contact" className="btn-primary">
            Start a Project
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
