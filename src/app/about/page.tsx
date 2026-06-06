import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { TEAM, PRINCIPLES, TECH_STACK } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about NEXA Tech Labs — an AI product studio founded by Muhamad Fauzan Al Farikhi, building practical digital systems for students and UMKM.',
}

const avatarColors = [
  { bg: 'rgba(0,212,184,0.1)', border: 'rgba(0,212,184,0.2)', text: 'rgba(0,212,184,0.8)' },
  { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.2)', text: 'rgba(99,102,241,0.8)' },
  { bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)', text: 'rgba(251,191,36,0.8)' },
  { bg: 'rgba(236,72,153,0.1)', border: 'rgba(236,72,153,0.2)', text: 'rgba(236,72,153,0.8)' },
  { bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.2)', text: 'rgba(59,130,246,0.8)' },
  { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.2)', text: 'rgba(34,197,94,0.8)' },
  { bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)', text: 'rgba(249,115,22,0.8)' },
]

const highlights = [
  'Founder-led product studio',
  'Student-built, product-focused',
  'Actively building NexCamp',
  'Exploring applied AI and SaaS products',
  'Working with a small multidisciplinary team',
]

export default function AboutPage() {
  const founder = TEAM.find((m) => m.isFounder)!
  const coreTeam = TEAM.filter((m) => !m.isFounder)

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
              About
            </p>
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl leading-tight tracking-tight mb-4">
              Built seriously.<br />
              <span className="text-slate-500">Started small.</span>
            </h1>
          </div>
        </section>

        {/* Brand story */}
        <section className="py-16 bg-[#04080f]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Story */}
              <div>
                <p className="section-label mb-6">
                  <span className="w-4 h-px bg-teal-500 inline-block" />
                  Our Story
                </p>
                <p className="text-slate-300 text-base leading-relaxed mb-5">
                  Founded by Muhamad Fauzan Al Farikhi, an Informatics student at Universitas Gunadarma,
                  NEXA Tech Labs started as a product exploration lab focused on building practical AI-powered
                  systems for academic and business workflows.
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  What began as a personal drive to solve real problems — disorganized academic workflows,
                  complex UMKM operations — evolved into a structured AI product studio with a clear direction:
                  build systems that genuinely help people work better.
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  NEXA is early-stage, honest about that, and building deliberately. No inflated claims.
                  No fake metrics. Just real work, real research, and a team that shows up.
                </p>

                {/* Highlights */}
                <div className="flex flex-col gap-2">
                  {highlights.map((h) => (
                    <div key={h} className="flex items-center gap-3 text-slate-400 text-sm">
                      <span className="w-4 h-px bg-teal-500/50 shrink-0" />
                      {h}
                    </div>
                  ))}
                </div>
              </div>

              {/* Principles */}
              <div>
                <p className="section-label mb-6">
                  <span className="w-4 h-px bg-teal-500 inline-block" />
                  How We Work
                </p>
                <div className="flex flex-col gap-4">
                  {PRINCIPLES.map((p, i) => (
                    <div key={p.title} className="card-dark rounded-xl p-5">
                      <div className="flex items-start gap-4">
                        <span className="number-accent text-xs shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <h3 className="font-display font-semibold text-white text-sm mb-1">{p.title}</h3>
                          <p className="text-slate-500 text-sm leading-relaxed">{p.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-8">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Founder
            </p>
            <div className="card-dark rounded-2xl p-8 md:p-10 max-w-2xl">
              <div className="flex items-start gap-5 mb-6">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center font-display font-bold text-lg shrink-0"
                  style={{
                    background: avatarColors[0].bg,
                    border: `1px solid ${avatarColors[0].border}`,
                    color: avatarColors[0].text,
                  }}
                >
                  {founder.initials}
                </div>
                <div>
                  <h2 className="font-display font-bold text-white text-xl mb-1">{founder.name}</h2>
                  <p className="text-teal-500/70 text-xs font-mono-nexa mb-1">{founder.role}</p>
                  {founder.note && (
                    <p className="text-slate-600 text-xs font-mono-nexa">{founder.note}</p>
                  )}
                </div>
              </div>
              <div className="section-divider mb-5" />
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                Fauzan is an Informatics student at Universitas Gunadarma with a focus on full-stack development
                and applied AI systems. He leads product direction, strategy, and technical architecture at NEXA Tech Labs.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Beyond NEXA, Fauzan also explores independent technical experiments — including personal machine
                learning projects focused on retail forecasting and business dashboards.
              </p>
            </div>
          </div>
        </section>

        {/* Core Team */}
        <section className="py-16 bg-[#04080f]">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-4">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Core Team
            </p>
            <h2 className="font-display font-bold text-white text-2xl mb-3">The people behind NEXA.</h2>
            <p className="text-slate-500 text-sm mb-10 max-w-lg">
              A small multidisciplinary team covering product, engineering, design, project management,
              quality assurance, marketing, and sales.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coreTeam.map((member, i) => {
                const color = avatarColors[(i + 1) % avatarColors.length]
                return (
                  <div key={member.name} className="card-dark rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-sm shrink-0"
                        style={{ background: color.bg, border: `1px solid ${color.border}`, color: color.text }}
                      >
                        {member.initials}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-white text-sm">{member.name}</p>
                        <p className="text-slate-600 text-xs font-mono-nexa">{member.role}</p>
                      </div>
                    </div>
                    <p className="text-slate-600 text-xs leading-relaxed">{member.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="section-divider absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-4">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Technology
            </p>
            <h2 className="font-display font-bold text-white text-2xl mb-8">What we build with.</h2>
            <div className="flex flex-wrap gap-2.5">
              {TECH_STACK.map((tech) => (
                <span key={tech.name} className="tech-badge">{tech.name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#04080f] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-white text-2xl mb-3">
              Want to collaborate or work with us?
            </h2>
            <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
              Whether you&apos;re a client, partner, or potential collaborator — we&apos;re open to conversations.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact" className="btn-primary">Work With Us</Link>
              <Link href="/products" className="btn-ghost">Explore Products</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
