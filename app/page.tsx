import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { TechStack } from '@/components/tech-stack'
import { Projects } from '@/components/projects'
import { Architecture } from '@/components/architecture'
import { Activity } from '@/components/activity'
import { Blog } from '@/components/blog'
import { Footer } from '@/components/footer'
import { MouseGlow } from '@/components/mouse-glow'

export default function Page() {
  return (
    <>
      <MouseGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Architecture />
        <Activity />
        <Blog />
      </main>
      <Footer />
    </>
  )
}
