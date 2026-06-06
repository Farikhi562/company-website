import Link from 'next/link'
import { PRODUCTS } from '@/lib/data'

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-[#060d1a] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Featured Products
            </p>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight tracking-tight">
              What NEXA is building.
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-teal-500 hover:text-teal-400 font-medium transition-colors"
          >
            View all products
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {PRODUCTS.map((product, i) => (
            <div
              key={product.slug}
              id={product.slug}
              className="card-dark rounded-2xl p-7 group flex flex-col"
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-start gap-4">
                  {/* Product logo or fallback icon */}
                  {product.logo ? (
                    <div
                      className="w-12 h-12 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      <img
                        src={product.logo}
                        alt={product.name}
                        className="w-full h-full object-contain p-1.5"
                      />
                    </div>
                  ) : (
                    <div
                      className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center font-display font-bold text-sm"
                      style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.12)', color: 'rgba(0,212,184,0.6)' }}
                    >
                      {product.name.substring(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div>
                    <p className="text-slate-600 text-xs font-mono-nexa mb-1">
                      {String(i + 1).padStart(2, '0')} / NEXA PRODUCTS
                    </p>
                    <h3 className="font-display font-bold text-white text-xl leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-teal-500/70 text-xs mt-0.5 font-mono-nexa">
                      {product.categoryShort}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-xs px-2.5 py-1 rounded-md font-mono-nexa shrink-0 ${
                    product.statusColor === 'teal'
                      ? 'status-teal'
                      : product.statusColor === 'amber'
                      ? 'status-amber'
                      : 'status-purple'
                  }`}
                >
                  {product.status}
                </span>
              </div>

              {/* Divider */}
              <div className="section-divider mb-5" />

              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
                {product.tagline}
              </p>

              {/* Tech focus */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.techFocus.slice(0, 4).map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link
                href={product.ctaHref}
                className="inline-flex items-center gap-2 text-sm text-teal-500 hover:text-teal-400 font-medium font-display transition-all duration-200 group-hover:gap-3"
              >
                {product.cta}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
