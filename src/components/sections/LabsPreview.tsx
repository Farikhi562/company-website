import Link from 'next/link'
import { LABS_EXPERIMENTS } from '@/lib/data'

export default function LabsPreview() {
  const preview = LABS_EXPERIMENTS.slice(0, 4)

  return (
    <section className="py-24 bg-[#060d1a] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Applied AI Labs
            </p>
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl leading-tight tracking-tight">
              Where ideas become
              <br />
              <span className="text-slate-500">experiments.</span>
            </h2>
            <p className="text-slate-500 text-sm mt-4 max-w-sm">
              Internal research space for AI features, workflows, and prototypes. Not everything ships — but everything teaches.
            </p>
          </div>
          <Link
            href="/labs"
            className="inline-flex items-center gap-2 text-sm text-teal-500 hover:text-teal-400 font-medium transition-colors shrink-0"
          >
            View all experiments
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        {/* Labs grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {preview.map((exp) => (
            <div key={exp.name} className="card-dark rounded-xl p-5 group">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display font-semibold text-white text-sm">{exp.name}</h3>
                <span className="text-xs px-2 py-1 rounded-md font-mono-nexa status-purple shrink-0 ml-3">
                  {exp.tag}
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                {exp.description}
              </p>
              <p className="text-slate-700 text-xs font-mono-nexa">{exp.area}</p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 text-center">
          <p className="text-slate-700 text-xs font-mono-nexa">
            All experiments are internal research — not production-ready products.
          </p>
        </div>
      </div>
    </section>
  )
}
