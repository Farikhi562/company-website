import Link from 'next/link'
import { SITE } from '@/lib/data'

export default function ContactCTA() {
  return (
    <section className="py-24 bg-[#04080f] relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,212,184,0.08), transparent)' }}
      />
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <p className="section-label mb-6 justify-center">
          <span className="w-4 h-px bg-teal-500 inline-block" />
          Get In Touch
          <span className="w-4 h-px bg-teal-500 inline-block" />
        </p>

        <h2
          className="font-display font-extrabold text-white leading-tight tracking-tight mb-5"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Let&apos;s build something{' '}
          <span className="text-gradient-teal">useful.</span>
        </h2>

        <p className="text-slate-500 text-base leading-relaxed mb-10 max-w-xl mx-auto">
          Whether it&apos;s an academic product, UMKM website, AI prototype, or early-stage digital system —
          NEXA Tech Labs is built to turn useful ideas into practical products.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Link href="/contact" className="btn-primary">
            Contact NEXA
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link href="/products" className="btn-ghost">
            Explore Products
          </Link>
          <a href={`mailto:${SITE.email.hello}`} className="btn-ghost">
            Email Us
          </a>
        </div>

        {/* Email display */}
        <p className="text-slate-700 text-sm font-mono-nexa">
          {SITE.email.hello}
        </p>
      </div>
    </section>
  )
}
