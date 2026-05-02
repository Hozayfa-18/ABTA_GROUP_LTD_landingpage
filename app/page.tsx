import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Benefits from '@/components/sections/Benefits'
import Stats from '@/components/sections/Stats'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Benefits />
        <Stats />
      </main>
    </>
  )
}
