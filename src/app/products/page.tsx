import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { PRODUCTS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Explore NEXA Tech Labs products: NexCamp, NEXA Sphere, Client Web Systems, and Applied AI Labs.',
}

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Page header */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(0,212,184,0.08), transparent)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Products
            </p>
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl leading-tight tracking-tight mb-4">
              What NEXA builds.
            </h1>
            <p className="text-slate-500 text-base max-w-xl leading-relaxed">
              From AI-powered academic platforms to UMKM business tools and applied AI experiments — these are the systems we&apos;re building and researching.
            </p>
          </div>
        </section>

        {/* Products */}
        <section className="py-16 bg-[#04080f]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
            {PRODUCTS.map((product, i) => (
              <div
                key={product.slug}
                id={product.slug}
                className="card-dark rounded-2xl p-8 md:p-10"
              >
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Left: Main info */}
                  <div className="md:col-span-2">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      {product.logo && (
                        <div
                          className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                        >
                          <img src={product.logo} alt={product.name} className="w-full h-full object-contain p-1.5" />
                        </div>
                      )}
                      <span className="text-slate-700 text-xs font-mono-nexa">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-md font-mono-nexa ${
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

                    <h2 className="font-display font-bold text-white text-2xl md:text-3xl mb-1">
                      {product.name}
                    </h2>
                    <p className="text-teal-500/60 text-xs font-mono-nexa mb-5">
                      {product.category}
                    </p>

                    <div className="section-divider mb-5" />

                    <p className="text-slate-400 leading-relaxed mb-6">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="grid sm:grid-cols-2 gap-2 mb-6">
                      {product.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-slate-500 text-sm">
                          <span className="w-1 h-1 rounded-full bg-teal-500/50 shrink-0" />
                          {feat}
                        </div>
                      ))}
                    </div>

                    <Link
                      href={product.ctaHref}
                      className="btn-primary inline-flex"
                    >
                      {product.cta}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  </div>

                  {/* Right: Tech stack */}
                  <div>
                    <p className="text-slate-700 text-xs font-mono-nexa tracking-wider uppercase mb-4">
                      Tech Focus
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {product.techFocus.map((tech) => (
                        <span key={tech} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#060d1a] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-white text-2xl mb-3">
              Interested in working with us?
            </h2>
            <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
              Whether you need a custom product, want to collaborate, or are exploring a partnership — reach out.
            </p>
            <Link href="/contact" className="btn-primary">
              Start a Conversation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
