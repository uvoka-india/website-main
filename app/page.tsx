import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import TrustBar from "@/components/TrustBar"
import TrustedBySection from "@/components/TrustedBySection"
import ResultsSection from "@/components/ResultsSection"
import FavikonSection from "@/components/FavikonSection"
import TestimonialsSection from "@/components/TestimonialsSection"
import ServicesSection from "@/components/ServicesSection"
import PackagesSection from "@/components/PackagesSection"
import ProcessSection from "@/components/ProcessSection"
import AboutSection from "@/components/AboutSection"
import TeamSection from "@/components/TeamSection"
import FAQSection from "@/components/FAQSection"
import { CTASection } from "@/components/CTASection"
import Footer from "@/components/Footer"
import { JsonLd, faqJsonLd, webPageJsonLd } from "@/components/StructuredData"

export default function UvokaWebsite() {
  return (
    <div className="min-h-screen text-gray-900 dark:text-white transition-colors duration-300">
      <JsonLd data={webPageJsonLd("/", "UVOKA - LinkedIn Personal Branding Agency")} />
      <JsonLd data={faqJsonLd()} />
      <Header />
      <main id="main">
        <HeroSection />
        <TrustedBySection />
        <TrustBar />
        <ResultsSection />
        <FavikonSection />
        <TestimonialsSection />
        <ServicesSection />
        <PackagesSection />
        <ProcessSection />
        <AboutSection />
        <TeamSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
