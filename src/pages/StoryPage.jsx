import StoryIntro from '../components/StoryIntro.jsx'
import AboutNumbers from '../components/AboutNumbers.jsx'
import Faq from '../components/Faq.jsx'
import { story } from '../data/site.js'

export default function StoryPage() {
  return (
    <>
      <StoryIntro story={story} />
      <AboutNumbers showIntro={false} large />
      <Faq />
    </>
  )
}
