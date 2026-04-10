import { getDictionary, type Lang } from '@/translations'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import HowItWorks from '@/components/HowItWorks'
import Benefits from '@/components/Benefits'
import ArtistSection from '@/components/ArtistSection'
import PricingSection from '@/components/PricingSection'
import VideoSection from '@/components/VideoSection'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

interface Props {
  params: { lang: Lang }
}

export default function Page({ params: { lang } }: Props) {
  const dict = getDictionary(lang)

  return (
    <main>
      <Header dict={dict} lang={lang} />
      <Hero dict={dict} />
      <Services dict={dict} />
      <HowItWorks dict={dict} />
      <Benefits dict={dict} />
      <ArtistSection dict={dict} />
      <PricingSection dict={dict} />
      <VideoSection dict={dict} />
      <ContactForm dict={dict} />
      <Footer dict={dict} lang={lang} />
    </main>
  )
}
