import Link from 'next/link'

const badges = [
  'AI Product Studio',
  'SaaS Experiments',
  'Student Productivity',
  'UMKM Automation',
  'Applied AI',
]

// Mini product card previews for the hero visual
const heroCards = [
  {
    label: 'NexCamp',
    tag: 'Active Dev',
    tagColor: 'teal',
    desc: 'Academic productivity platform',
    icon: '◈',
  },
  {
    label: 'NEXA Sphere',
    tag: 'Research',
    tagColor: 'amber',
    desc: 'UMKM business intelligence',
    icon: '◎',
  },
  {
    label: 'Applied AI Labs',
    tag: 'Experimental',
    tagColor: 'purple',
    desc: 'AI workflow experiments',
    icon: '⬡',
  },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Hero glow */}
      <div className="absolute inset-0 hero-spotlight pointer-events-none" />

      {/* Left accent glow */}
      <div
        className="absolute -left-32 top-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,184,0.06), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            {/* Label */}
            <div className="flex items-center gap-2 mb-8 animate-fade-up">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-teal-500/20 bg-teal-500/5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse-dot" />
                <span className="text-teal-400 text-xs font-mono-nexa tracking-widest uppercase">
                  AI Product Studio
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1
              className="font-display font-extrabold leading-[1.05] tracking-tight mb-6 animate-fade-up delay-100"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', color: '#f1f5f9' }}
            >
              Applied AI.
              <br />
              <span className="text-gradient-teal">Useful systems.</span>
              <br />
              Real workflows.
            </h1>

            {/* Subheadline */}
            <p
              className="text-slate-400 leading-relaxed mb-8 max-w-md animate-fade-up delay-200"
              style={{ fontSize: '1.0625rem' }}
            >
              NEXA Tech Labs builds AI-powered digital products for students, UMKM, and modern
              workflows — from academic productivity platforms to business automation and applied AI
              experiments.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-12 animate-fade-up delay-300">
              <Link href="/products" className="btn-primary">
                Explore Products
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/contact" className="btn-ghost">
                Work With Us
              </Link>
            </div>

            {/* Badge chips */}
            <div className="flex flex-wrap gap-2 animate-fade-up delay-400">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 text-xs rounded-full border border-white/8 text-slate-500 bg-white/2 font-mono-nexa"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Visual — abstract product cards */}
          <div className="hidden lg:flex flex-col gap-4 relative animate-fade-up delay-300">
            {/* Glow behind cards */}
            <div
              className="absolute -inset-8 rounded-3xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,212,184,0.05), transparent)' }}
            />

            {heroCards.map((card, i) => (
              <div
                key={card.label}
                className="card-dark rounded-xl p-5 animate-float"
                style={{
                  animationDelay: `${i * 1.5}s`,
                  marginLeft: i === 1 ? '2rem' : i === 2 ? '1rem' : '0',
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                      style={{ background: 'rgba(0,212,184,0.08)', color: 'rgba(0,212,184,0.7)' }}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-sm">{card.label}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{card.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-md font-mono-nexa ${
                      card.tagColor === 'teal'
                        ? 'status-teal'
                        : card.tagColor === 'amber'
                        ? 'status-amber'
                        : 'status-purple'
                    }`}
                  >
                    {card.tag}
                  </span>
                </div>

                {/* Fake progress bar / visualization */}
                <div className="mt-3 h-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: i === 0 ? '68%' : i === 1 ? '35%' : '52%',
                      background:
                        card.tagColor === 'teal'
                          ? 'rgba(0,212,184,0.5)'
                          : card.tagColor === 'amber'
                          ? 'rgba(251,191,36,0.5)'
                          : 'rgba(167,139,250,0.5)',
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Bottom label */}
            <p className="text-center text-slate-700 text-xs font-mono-nexa mt-2">
              nexa.labs / v0.1.0 — active development
            </p>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="hidden md:flex justify-center mt-16">
          <div className="flex flex-col items-center gap-2 opacity-30">
            <span className="text-slate-500 text-xs font-mono-nexa tracking-wider uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
