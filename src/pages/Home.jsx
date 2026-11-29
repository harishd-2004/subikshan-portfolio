import Hero from '../components/Hero'
import PosterCarousel from '../components/PosterCarousel'
import Expertise from '../components/Expertise'
import WorkIndex from '../components/WorkIndex'
import Banners from '../components/Banners'
import Faq from '../components/Faq'

export default function Home() {
  return (
    <main>
      <Hero />
      <PosterCarousel />
      <Expertise />
      <WorkIndex />
      <Banners />
      <Faq />
    </main>
  )
}
