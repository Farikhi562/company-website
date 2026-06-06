import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { SERVICES, TECH_STACK } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Services',
  description: 'NEXA Tech Labs services — web development, SaaS MVP, AI prototypes, and digital systems for UMKM and startups.',
}

// Icons as inline SVG components
const serviceIcons: Record<string, ReactNode> = {
  web: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="1.5" y="3" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M5 7h8M5 10h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  catalog: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  portfolio: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="4" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M6 4V3a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M9 9v0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  dashboard: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 7h14" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M7 7v9" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  database: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <ellipse cx="9" cy="5" rx="6" ry="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3 5v4c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3 9v4c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V9" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
  ai: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M9 2v2M9 14v2M2 9h2M14 9h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M4.1 4.1l1.4 1.4M12.5 12.5l1.4 1.4M4.1 13.9l1.4-1.4M12.5 5.5l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  code: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M6 6L2 9l4 3M12 6l4 3-4 3M10 4l-2 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  saas: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M3 13a4 4 0 01.8-7.9A5 5 0 0114.8 7 3.5 3.5 0 0115 14H3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Header */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(0,212,184,0.07), transparent)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Services
            </p>
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl leading-tight tracking-tight mb-4">
              What we can<br />
              <span className="text-slate-500">build for you.</span>
            </h1>
            <p className="text-slate-500 text-base max-w-xl leading-relaxed">
              Web development, AI prototypes, SaaS MVPs, and digital systems for UMKM, creators, and early-stage businesses.
              Practical builds. Clean output. No fluff.
            </p>
          </div>
        </section>

        {/* Services grid */}
        <section className="py-16 bg-[#04080f]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((service) => (
                <div key={service.name} className="card-dark rounded-2xl p-6 group">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-teal-500/60 group-hover:text-teal-400 transition-colors mb-5"
                    style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.1)' }}
                  >
                    {serviceIcons[service.icon]}
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-2">{service.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stack we use */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Stack We Use
            </p>
            <h2 className="font-display font-bold text-white text-2xl mb-8">Tools of the trade.</h2>
            <div className="flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span key={tech.name} className="tech-badge">
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#04080f] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-white text-2xl mb-3">
              Ready to start a project?
            </h2>
            <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
              Tell us what you&apos;re building — or what problem you need solved. We&apos;ll figure out the rest together.
            </p>
            <Link href="/contact" className="btn-primary">
              Start a Project
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
