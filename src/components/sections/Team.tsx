import { TEAM } from '@/lib/data'

// Subtle color palette for initials avatars
const avatarColors = [
  { bg: 'rgba(0,212,184,0.1)', border: 'rgba(0,212,184,0.2)', text: 'rgba(0,212,184,0.8)' },
  { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.2)', text: 'rgba(99,102,241,0.8)' },
  { bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)', text: 'rgba(251,191,36,0.8)' },
  { bg: 'rgba(236,72,153,0.1)', border: 'rgba(236,72,153,0.2)', text: 'rgba(236,72,153,0.8)' },
  { bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.2)', text: 'rgba(59,130,246,0.8)' },
  { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.2)', text: 'rgba(34,197,94,0.8)' },
  { bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)', text: 'rgba(249,115,22,0.8)' },
]

export default function Team() {
  const founder = TEAM.find((m) => m.isFounder)!
  const coreTeam = TEAM.filter((m) => !m.isFounder)

  return (
    <section className="py-24 bg-[#060d1a] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <p className="section-label mb-3">
            <span className="w-4 h-px bg-teal-500 inline-block" />
            Founder & Core Team
          </p>
          <h2 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight tracking-tight">
            A small team
            <br />
            <span className="text-slate-500">building real things.</span>
          </h2>
          <p className="text-slate-500 text-sm mt-4 max-w-lg">
            NEXA Tech Labs is built by a small multidisciplinary team working across product, engineering, design,
            project management, quality assurance, marketing, and sales.
          </p>
        </div>

        {/* Founder card — featured */}
        <div className="card-dark rounded-2xl p-8 mb-5 group">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Avatar */}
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

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h3 className="font-display font-bold text-white text-lg">{founder.name}</h3>
                <span className="status-teal text-xs px-2.5 py-1 rounded-md font-mono-nexa">
                  {founder.role}
                </span>
              </div>
              <p className="text-slate-500 text-sm">{founder.description}</p>
              {founder.note && (
                <p className="text-slate-700 text-xs mt-1 font-mono-nexa">{founder.note}</p>
              )}
            </div>
          </div>
        </div>

        {/* Core team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreTeam.map((member, i) => {
            const color = avatarColors[(i + 1) % avatarColors.length]
            return (
              <div key={member.name} className="card-dark rounded-xl p-5 group">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-bold text-sm shrink-0"
                    style={{
                      background: color.bg,
                      border: `1px solid ${color.border}`,
                      color: color.text,
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-white text-sm">{member.name}</p>
                    <p className="text-slate-600 text-xs font-mono-nexa">{member.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs mt-3 leading-relaxed">{member.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
