import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyDownloadBar from "@/components/StickyDownloadBar";
import { faqs } from "@/components/landing/faqData";
import FAQSection from "@/components/landing/FAQSection";
import { Hero, HowItWorks, Features, Households, Free, FinalCTA } from "@/components/home/Home";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Households />
        <Free />
        <FAQSection />
        <FinalCTA />
      </main>
      <StickyDownloadBar />
      <Footer />
    </>
  );
}
