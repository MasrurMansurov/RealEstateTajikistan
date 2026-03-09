import Header from '@/components/Header/Header'
import Hero from '@/components/Hero/Hero'
import Stats from '@/components/Stats/Stats'
import Services from '@/components/Services/Services'
import Properties from '@/components/Properties/Properties'
import About from '@/components/About/About'
import HowItWorks from '@/components/HowItWorks/HowItWorks'
import Testimonials from '@/components/Testimonials/Testimonials'
import ContactForm from '@/components/ContactForm/ContactForm'
import Footer from '@/components/Footer/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Properties />
        <About />
        <HowItWorks />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
