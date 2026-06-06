import type { Metadata } from 'next'
import { Inter, Syne, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nexatechlabs.my.id'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  title: {
    default: 'NEXA Tech Labs — AI Product Studio',
    template: '%s | NEXA Tech Labs',
  },
  description:
    'NEXA Tech Labs is an AI product studio building practical digital systems for students, UMKM, and real-world workflows — including NexCamp, NEXA Sphere, Client Web Systems, and Applied AI Labs.',
  keywords: [
    'NEXA Tech Labs',
    'NexCamp',
    'NEXA Campus',
    'AI Product Studio',
    'SaaS',
    'EdTech',
    'UMKM Automation',
    'Applied AI',
    'Full-Stack Development',
    'Muhamad Fauzan Al Farikhi',
    'Gunadarma',
    'Supabase',
    'Next.js',
  ],
  authors: [{ name: 'Muhamad Fauzan Al Farikhi' }],
  creator: 'NEXA Tech Labs',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexatechlabs.my.id',
    siteName: 'NEXA Tech Labs',
    title: 'NEXA Tech Labs — AI Product Studio',
    description: 'AI-powered digital products for students, UMKM, and modern workflows.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NEXA Tech Labs — AI Product Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXA Tech Labs — AI Product Studio',
    description: 'AI-powered digital products for students, UMKM, and modern workflows.',
    images: ['/og-image.png'],
    creator: '@nexatechlabs',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://nexatechlabs.my.id',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NEXA Tech Labs',
  url: 'https://nexatechlabs.my.id',
  description:
    'NEXA Tech Labs is an AI product studio building practical digital systems for students, UMKM, and real-world workflows.',
  email: 'hello@nexatechlabs.my.id',
  founder: {
    '@type': 'Person',
    name: 'Muhamad Fauzan Al Farikhi',
    jobTitle: 'CEO / Founder',
  },
  sameAs: [
    'https://github.com/nexatechlabs',
  ],
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Muhamad Fauzan Al Farikhi',
  jobTitle: 'CEO / Founder',
  worksFor: {
    '@type': 'Organization',
    name: 'NEXA Tech Labs',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universitas Gunadarma',
  },
  description: 'Informatics student at Universitas Gunadarma. Full-Stack & AI Builder. Founder of NEXA Tech Labs.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="bg-[#060d1a] text-white antialiased font-body">
        {children}
      </body>
    </html>
  )
}
