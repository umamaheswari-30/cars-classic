import Gallery from '../components/Gallery.jsx'
import SpecSheet from '../components/SpecSheet.jsx'
import Services from '../components/Services.jsx'
import Faq from '../components/Faq.jsx'
import Location from '../components/Location.jsx'
import { featuredCar } from '../data/site.js'
import toyota from '../assets/images/toyota-2000gt.jpg'
import coronet from '../assets/images/dodge-coronet.jpg'
import wagon from '../assets/images/olds-cutlass-wagon.jpg'
import corvette from '../assets/images/corvette-1962.jpg'

export default function CarPage() {
  const lead = { src: toyota, alt: `${featuredCar.name} photographed from the rear three-quarter` }
  const frames = [
    { src: coronet, alt: 'Front three-quarter view in the shop yard' },
    { src: wagon, alt: 'Side profile at speed' },
    { src: corvette, alt: 'Cabin and dashboard detail' },
    { src: toyota, alt: 'Rear haunch and tail lamp detail', position: '80% 60%' },
  ]

  return (
    <>
      <section id="top" className="shell pb-2 pt-10 sm:pt-14 lg:pt-[104px]">
        <h1 className="heading-xl text-[clamp(2.25rem,8.5vw,10.2rem)]">{featuredCar.name}</h1>
      </section>

      <Gallery lead={lead} frames={frames} />
      <SpecSheet car={featuredCar} />
      <Services />
      <Faq />
      <Location />
    </>
  )
}
