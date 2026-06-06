import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { LABS_EXPERIMENTS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Labs',
  description: 'NEXA Tech Labs Applied AI research space — experiments, prototypes, and AI workflow ideas.',
}

const tagColors: Record<string, string> = {
  'Prototype': 'status-teal',
  'Experimental': 'status-purple',
  'Internal Research': 'status-amber',
  'Research Concept': 'status-amber',
}

export default function LabsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Header */}
        <section className="py-16 bg-[#060d1a] relative">
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(167,139,250,0.06), transparent)' }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Applied AI Labs
            </p>
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl leading-tight tracking-tight mb-4">
              Experiments &<br />
              <span className="text-slate-500">internal research.</span>
            </h1>
            <p className="text-slate-500 text-base max-w-xl leading-relaxed mb-6">
              Applied AI Labs is NEXA&apos;s internal space for AI experiments, workflow prototypes, and feature research.
              Not everything here ships — but everything here is real work.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Prototype', 'Experimental', 'Internal Research', 'Research Concept'].map((tag) => (
                <span key={tag} className={`text-xs px-2.5 py-1 rounded-md font-mono-nexa ${tagColors[tag]}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Experiments grid */}
        <section className="py-16 bg-[#04080f]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {LABS_EXPERIMENTS.map((exp, i) => (
                <div key={exp.name} className="card-dark rounded-2xl p-6 group">
                  <div className="flex items-start justify-between mb-4">
                    <span className="number-accent text-xs">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`text-xs px-2 py-1 rounded-md font-mono-nexa ${tagColors[exp.tag] ?? 'status-purple'}`}>
                      {exp.tag}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-2">{exp.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{exp.description}</p>
                  <div className="section-divider mb-4" />
                  <p className="text-slate-700 text-xs font-mono-nexa">{exp.area}</p>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="mt-12 card-dark rounded-xl p-6 text-center">
              <p className="text-slate-600 text-sm">
                All items in Applied AI Labs are{' '}
                <span className="text-slate-500">internal research, experiments, or prototypes</span>.
                They are not production-ready products and may change, merge, or be discontinued at any time.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#060d1a] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-display font-bold text-white text-2xl mb-3">
              Interested in collaborating on applied AI?
            </h2>
            <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
              We&apos;re always open to conversations about AI research, workflow experiments, and product ideas.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact" className="btn-primary">
                Get In Touch
              </Link>
              <Link href="/products" className="btn-ghost">
                View Products
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
