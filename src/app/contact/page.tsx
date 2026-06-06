import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { SITE } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with NEXA Tech Labs — client inquiries, partnership, collaboration, and project requests.',
}

const inquiryTypes = [
  {
    title: 'Client Project',
    description: 'UMKM website, landing page, dashboard, or digital product development.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="4" width="14" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M6 4V3a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    title: 'Partnership',
    description: 'Community collaboration, campus partnership, or institutional inquiry.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 9a6 6 0 1012 0A6 6 0 003 9z" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M9 6v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Collaboration',
    description: 'Technical collaboration, AI research, or open project inquiry.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M8.5 8.5l1 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'General Inquiry',
    description: 'Any other question, feedback, or conversation about NEXA.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 16.5a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M9 9.5V9a2 2 0 10-2-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="9" cy="12" r="0.75" fill="currentColor"/>
      </svg>
    ),
  },
]

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Header */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(0,212,184,0.08), transparent)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Contact
            </p>
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl leading-tight tracking-tight mb-4">
              Let&apos;s build something<br />
              <span className="text-gradient-teal">useful.</span>
            </h1>
            <p className="text-slate-500 text-base max-w-xl leading-relaxed">
              Whether it&apos;s an academic product, UMKM website, AI prototype, or early-stage digital system —
              NEXA Tech Labs is built to turn useful ideas into practical products.
            </p>
          </div>
        </section>

        {/* Inquiry types */}
        <section className="py-16 bg-[#04080f]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left: Inquiry types */}
              <div>
                <p className="section-label mb-6">
                  <span className="w-4 h-px bg-teal-500 inline-block" />
                  What can we help with?
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {inquiryTypes.map((type) => (
                    <div key={type.title} className="card-dark rounded-xl p-5">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-teal-500/60 mb-4"
                        style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.1)' }}
                      >
                        {type.icon}
                      </div>
                      <h3 className="font-display font-semibold text-white text-sm mb-1">{type.title}</h3>
                      <p className="text-slate-600 text-xs leading-relaxed">{type.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Contact info */}
              <div>
                <p className="section-label mb-6">
                  <span className="w-4 h-px bg-teal-500 inline-block" />
                  Reach us directly
                </p>

                {/* Email cards */}
                <div className="flex flex-col gap-4 mb-8">
                  <a
                    href={`mailto:${SITE.email.hello}`}
                    className="card-dark rounded-xl p-5 group flex items-center gap-4"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-teal-500/60 group-hover:text-teal-400 transition-colors shrink-0"
                      style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.1)' }}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                        <path d="M1.5 4L8 9L14.5 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs font-mono-nexa mb-0.5">General</p>
                      <p className="text-white text-sm font-display font-medium group-hover:text-teal-400 transition-colors">
                        {SITE.email.hello}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE.email.contact}`}
                    className="card-dark rounded-xl p-5 group flex items-center gap-4"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-teal-500/60 group-hover:text-teal-400 transition-colors shrink-0"
                      style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.1)' }}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                        <path d="M1.5 4L8 9L14.5 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs font-mono-nexa mb-0.5">Business</p>
                      <p className="text-white text-sm font-display font-medium group-hover:text-teal-400 transition-colors">
                        {SITE.email.contact}
                      </p>
                    </div>
                  </a>
                </div>

                {/* Note */}
                <div
                  className="rounded-xl p-5"
                  style={{ background: 'rgba(0,212,184,0.04)', border: '1px solid rgba(0,212,184,0.1)' }}
                >
                  <p className="text-teal-400 text-xs font-mono-nexa mb-2">Response time</p>
                  <p className="text-slate-500 text-sm">
                    We typically respond within 1–3 business days. For urgent inquiries, mention it in your email subject line.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick links */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <p className="text-slate-600 text-sm mb-6">Or explore more about NEXA</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/products" className="btn-ghost">View Products</Link>
              <Link href="/services" className="btn-ghost">Services</Link>
              <Link href="/labs" className="btn-ghost">Labs</Link>
              <Link href="/about" className="btn-ghost">About</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
