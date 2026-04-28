import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { Media } from './components/Media'
import { Card } from './components/Card'
import { WhatWeDo } from './components/WhatWeDo'
import { MonthlyDonation } from './components/MonthlyDonation'
import Hero1 from './components/Hero1'
import { CTASection } from './components/CTASection'
import { SuccessStories } from './components/SuccessStories'
import { Blog } from './components/Blog'
import { Testimonials } from './components/Testimonials'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <Media />
      <Card />
      <WhatWeDo />
      <MonthlyDonation /> 
      <Hero1 /> 
      <CTASection />
      <SuccessStories />
      <Blog />
      <Testimonials />    
      <Footer />
    </>
  )
}

export default App
