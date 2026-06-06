import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import WhatWeBuild from '@/components/sections/WhatWeBuild'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import ProductPhilosophy from '@/components/sections/ProductPhilosophy'
import LabsPreview from '@/components/sections/LabsPreview'
import ServicesPreview from '@/components/sections/ServicesPreview'
import TechStack from '@/components/sections/TechStack'
import Team from '@/components/sections/Team'
import ContactCTA from '@/components/sections/ContactCTA'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatWeBuild />
        <FeaturedProducts />
        <ProductPhilosophy />
        <LabsPreview />
        <ServicesPreview />
        <TechStack />
        <Team />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
