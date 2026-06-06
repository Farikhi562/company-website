const areas = [
  {
    number: '01',
    title: 'Academic Productivity',
    description:
      'Tools for students to manage schedules, deadlines, files, reminders, and academic workflows. Starting with Indonesia.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="3" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 7h8M6 10h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 17h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 15v2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    tags: ['EdTech', 'SaaS', 'NexCamp'],
  },
  {
    number: '02',
    title: 'Business Automation',
    description:
      'Digital systems for UMKM and small businesses — from landing pages to operational dashboards and workflow automation.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2L2 6v4c0 4 3.5 7.5 8 8.5 4.5-1 8-4.5 8-8.5V6L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    tags: ['UMKM', 'Web Dev', 'Dashboard'],
  },
  {
    number: '03',
    title: 'Applied AI Systems',
    description:
      'Practical AI for natural language input, document processing, forecasting concepts, and decision support — no hype, just utility.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 2v3M10 15v3M2 10h3M15 10h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M4.93 4.93l2.12 2.12M12.95 12.95l2.12 2.12M4.93 15.07l2.12-2.12M12.95 7.05l2.12-2.12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    tags: ['AI/ML', 'NLP', 'Research'],
  },
]

export default function WhatWeBuild() {
  return (
    <section className="py-24 bg-[#04080f] relative">
      <div className="absolute inset-0 bg-grid-sm opacity-60 pointer-events-none" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <p className="section-label mb-3">
            <span className="w-4 h-px bg-teal-500 inline-block" />
            What We Build
          </p>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight tracking-tight">
            Three focus areas.
            <br />
            <span className="text-slate-500">One clear purpose.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {areas.map((area) => (
            <div key={area.number} className="card-dark rounded-2xl p-7 group">
              {/* Number + Icon */}
              <div className="flex items-start justify-between mb-6">
                <span className="number-accent text-xs">{area.number}</span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-teal-500/60 group-hover:text-teal-400 transition-colors duration-200"
                  style={{ background: 'rgba(0,212,184,0.06)', border: '1px solid rgba(0,212,184,0.1)' }}
                >
                  {area.icon}
                </div>
              </div>

              <h3 className="font-display font-bold text-white text-lg mb-3 leading-tight">
                {area.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {area.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <span key={tag} className="tech-badge text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
