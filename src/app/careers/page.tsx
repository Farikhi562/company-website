import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { SITE } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join NEXA Tech Labs — we\'re a small team building practical AI-powered systems. Explore how to collaborate or grow with us.',
}

const values = [
  {
    title: 'Build, don\'t just talk',
    description:
      'We value people who ship. Whether it\'s a prototype, a design, or a plan — we want to see what you\'ve made.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 17L17 3M17 3H9M17 3v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Ownership over titles',
    description:
      'We\'re small enough that everyone leads something. Your role is defined by what you take responsibility for — not just what\'s on your card.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Learn by doing',
    description:
      'NEXA is built to be a place where students and early-career builders can develop real skills through real projects — not simulated tasks.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 3L2 7l8 4 8-4-8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 12l8 4 8-4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'No ego, high standards',
    description:
      'We care about quality without being precious about it. Good ideas come from anywhere. Bad code gets refactored. Mistakes get fixed.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2l2.4 5 5.6.8-4 3.9.9 5.5L10 14.5 5.1 17.2l.9-5.5-4-3.9 5.6-.8L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

const openAreas = [
  {
    area: 'Engineering',
    roles: ['Frontend Developer (Next.js / React)', 'Backend Developer (Supabase / Node.js)', 'AI/ML Engineer (Python / APIs)'],
    status: 'Actively looking',
    statusColor: 'teal',
  },
  {
    area: 'Design',
    roles: ['UI/UX Designer', 'Product Designer', 'Visual / Brand Design'],
    status: 'Open',
    statusColor: 'teal',
  },
  {
    area: 'Product & Operations',
    roles: ['Product Manager', 'Project Coordinator', 'QA / Tester'],
    status: 'Open',
    statusColor: 'teal',
  },
  {
    area: 'Business & Growth',
    roles: ['Marketing / Content', 'Sales / Business Development', 'Community & Partnerships'],
    status: 'Open',
    statusColor: 'amber',
  },
]

const perks = [
  'Work on real AI products, not simulated tasks',
  'Student-friendly — flexible hours, build around your schedule',
  'Be part of a small team where your work actually ships',
  'Hands-on experience with Next.js, Supabase, Python, and AI APIs',
  'Portfolio-worthy output on every project',
  'Flat structure — talk directly to the founder, no corporate filter',
]

export default function CareersPage() {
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
              Careers
            </p>
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl leading-tight tracking-tight mb-4">
              Build the future
              <br />
              <span className="text-gradient-teal">with us.</span>
            </h1>
            <p className="text-slate-500 text-base max-w-xl leading-relaxed mb-6">
              NEXA Tech Labs is a small, early-stage AI product studio. We&apos;re looking for students,
              junior builders, and early-career professionals who want to work on real products —
              not internship paperwork.
            </p>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.15)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse-dot" />
              <span className="text-teal-400 text-xs font-mono-nexa">Currently open to new collaborators</span>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-[#04080f]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-4">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              How We Work
            </p>
            <h2 className="font-display font-bold text-white text-2xl mb-10">
              What we care about.
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {values.map((v) => (
                <div key={v.title} className="card-dark rounded-xl p-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-teal-500/60 mb-4"
                    style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.1)' }}
                  >
                    {v.icon}
                  </div>
                  <h3 className="font-display font-semibold text-white text-sm mb-2">{v.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open areas */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-4">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Open Areas
            </p>
            <h2 className="font-display font-bold text-white text-2xl mb-3">
              Where we need people.
            </h2>
            <p className="text-slate-500 text-sm mb-10 max-w-lg">
              We don&apos;t post rigid job descriptions. These are areas where we&apos;re actively building
              and where the right person can make a real difference.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {openAreas.map((area) => (
                <div key={area.area} className="card-dark rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-white text-base">{area.area}</h3>
                    <span className={`text-xs px-2.5 py-1 rounded-md font-mono-nexa ${area.statusColor === 'teal' ? 'status-teal' : 'status-amber'}`}>
                      {area.status}
                    </span>
                  </div>
                  <div className="section-divider mb-4" />
                  <ul className="flex flex-col gap-2">
                    {area.roles.map((role) => (
                      <li key={role} className="flex items-center gap-2 text-slate-500 text-sm">
                        <span className="w-1 h-1 rounded-full bg-teal-500/50 shrink-0" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-xl p-5"
              style={{ background: 'rgba(0,212,184,0.04)', border: '1px solid rgba(0,212,184,0.1)' }}
            >
              <p className="text-slate-500 text-sm">
                <span className="text-teal-400 font-medium">Don&apos;t see your exact role?</span>{' '}
                Reach out anyway. If you have relevant skills and a genuine interest in what we&apos;re building,
                we want to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="py-16 bg-[#04080f]">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <p className="section-label mb-4">
                  <span className="w-4 h-px bg-teal-500 inline-block" />
                  What You Get
                </p>
                <h2 className="font-display font-bold text-white text-2xl mb-6">
                  Real work. Real portfolio.
                </h2>
                <ul className="flex flex-col gap-3">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-slate-400 text-sm">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: 'rgba(0,212,184,0.1)', color: 'rgba(0,212,184,0.7)' }}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="section-label mb-4">
                  <span className="w-4 h-px bg-teal-500 inline-block" />
                  Honest Disclaimer
                </p>
                <div className="card-dark rounded-xl p-6">
                  <p className="text-slate-400 text-sm leading-relaxed mb-3">
                    NEXA is an early-stage studio. We&apos;re not yet in a position to offer full-time salaries
                    or formal employment contracts for every role.
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">
                    What we offer is real work experience, a proper team environment, portfolio-worthy output,
                    and a place to grow alongside a product studio that&apos;s building in public.
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Compensation structure varies by role and contribution. We&apos;ll discuss this openly
                    during our first conversation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Apply CTA */}
        <section className="py-20 bg-[#060d1a] relative overflow-hidden">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,212,184,0.07), transparent)' }}
          />
          <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-display font-extrabold text-white text-3xl md:text-4xl mb-4 tracking-tight">
              Interested?
              <br />
              <span className="text-gradient-teal">Let&apos;s talk.</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-8 max-w-md mx-auto">
              Send us a short message — who you are, what you do, and what you want to build.
              No formal cover letter needed. Show us what you&apos;ve made.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <a
                href={`mailto:${SITE.email.hello}?subject=Joining NEXA Tech Labs`}
                className="btn-primary"
              >
                Apply via Email
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <Link href="/about" className="btn-ghost">
                Learn About NEXA
              </Link>
            </div>
            <p className="text-slate-700 text-sm font-mono-nexa">{SITE.email.hello}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
