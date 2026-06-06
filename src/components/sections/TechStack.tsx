import { TECH_STACK } from '@/lib/data'

const categories = ['Frontend', 'Language', 'Styling', 'Backend', 'Database', 'AI/ML', 'Deploy', 'DevOps']

export default function TechStack() {
  return (
    <section className="py-24 bg-[#04080f] relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-16 items-start">
          {/* Left: Text */}
          <div>
            <p className="section-label mb-3">
              <span className="w-4 h-px bg-teal-500 inline-block" />
              Technology Stack
            </p>
            <h2 className="font-display font-bold text-white text-3xl leading-tight tracking-tight mb-4">
              Built on proven tools.
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We choose technologies that are production-tested, well-documented, and won&apos;t become liabilities.
              Fast to deploy, easy to maintain, and scalable when needed.
            </p>
          </div>

          {/* Right: Tech badges by category */}
          <div className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 gap-6">
              {categories.map((cat) => {
                const items = TECH_STACK.filter((t) => t.category === cat)
                if (!items.length) return null
                return (
                  <div key={cat}>
                    <p className="text-slate-700 text-xs font-mono-nexa tracking-wider uppercase mb-3">
                      {cat}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {items.map((tech) => (
                        <span key={tech.name} className="tech-badge">
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
