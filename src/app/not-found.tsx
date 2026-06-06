import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center relative">
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,184,0.06), transparent)' }}
        />

        <div className="relative text-center px-6 max-w-lg">
          {/* 404 number */}
          <p className="font-display font-extrabold text-slate-800 select-none mb-2"
            style={{ fontSize: 'clamp(6rem, 20vw, 10rem)', lineHeight: 1 }}>
            404
          </p>

          {/* Label */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-8 h-px bg-teal-500/40" />
            <span className="text-teal-500 text-xs font-mono-nexa tracking-widest uppercase">Page not found</span>
            <span className="w-8 h-px bg-teal-500/40" />
          </div>

          <h1 className="font-display font-bold text-white text-2xl mb-3">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            The page you&apos;re looking for may have been moved, renamed, or doesn&apos;t exist.
            Head back to the homepage or explore what NEXA is building.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/" className="btn-primary">
              Back to Home
            </Link>
            <Link href="/products" className="btn-ghost">
              Explore Products
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
