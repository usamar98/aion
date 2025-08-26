'use client'
import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProblemSolution from '@/components/ProblemSolution'
// import Process from '@/components/Process'
import Tokenomics from '@/components/Tokenomics'
import KeyFeatures from '@/components/KeyFeatures'
import Roadmap from '@/components/Roadmap'
import AboutUs from '@/components/AboutUs'
import Footer from '@/components/Footer'

export default function Home() {
  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger)

    // Optimize ScrollTrigger for performance
    ScrollTrigger.config({
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
      ignoreMobileResize: true
    })

    // Batch DOM updates for better performance
    ScrollTrigger.batch("section", {
      onEnter: (elements) => {
        gsap.fromTo(elements, 
          { opacity: 0, y: 50 }, 
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }
        )
      },
      onLeave: (elements) => {
        // Pause heavy animations when leaving viewport
        elements.forEach(el => {
          const animations = gsap.getTweensOf(el)
          animations.forEach(anim => anim.pause())
        })
      },
      onEnterBack: (elements) => {
        // Resume animations when entering back
        elements.forEach(el => {
          const animations = gsap.getTweensOf(el)
          animations.forEach(anim => anim.resume())
        })
      }
    })

    ScrollTrigger.refresh()

    return () => {
      ScrollTrigger.killAll()
    }
  }, [])

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#0f0f0f' }}>
      <Header />
      <Hero />
      <ProblemSolution />
      {/* <Process /> */}
      {/* <Tokenomics /> */}
      <KeyFeatures />
      <Roadmap />
      <AboutUs />
      <Footer />
    </main>
  )
}
