import { PRINCIPLES } from '@/lib/data'

export default function ProductPhilosophy() {
  return (
    <section className="py-24 bg-[#04080f] relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,184,0.04), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Big quote */}
          <div>
            <p className="section-label mb-6">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Product Philosophy
            </p>
            <blockquote>
              <p
                className="font-display font-bold leading-tight tracking-tight text-white mb-6"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}
              >
                We do not build software
                <br />
                just to{' '}
                <span className="text-slate-600">look modern.</span>
              </p>
              <p
                className="font-display font-bold leading-tight tracking-tight text-white"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}
              >
                We build systems that help
                <br />
                people{' '}
                <span className="text-gradient-teal">organize, decide,</span>
                <br />
                and{' '}
                <span className="text-gradient-teal">move faster.</span>
              </p>
            </blockquote>

            {/* Attribution */}
            <div className="mt-8 flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-display font-bold"
                style={{ background: 'rgba(0,212,184,0.1)', color: 'rgba(0,212,184,0.7)', border: '1px solid rgba(0,212,184,0.15)' }}
              >
                MF
              </div>
              <div>
                <p className="text-slate-400 text-xs font-display">Muhamad Fauzan Al Farikhi</p>
                <p className="text-slate-600 text-xs">Founder, NEXA Tech Labs</p>
              </div>
            </div>
          </div>

          {/* Right: Three principles */}
          <div className="flex flex-col gap-5 pt-16">
            {PRINCIPLES.map((principle, i) => (
              <div
                key={principle.title}
                className="card-dark rounded-xl p-6 group"
              >
                <div className="flex items-start gap-4">
                  <span className="number-accent text-sm shrink-0 mt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-white text-sm mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
