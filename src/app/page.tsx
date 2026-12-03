import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyDownloadBar from "@/components/StickyDownloadBar";
import { faqs } from "@/components/landing/faqData";
import FAQSection from "@/components/landing/FAQSection";
import ToolsSection from "@/components/landing/ToolsSection";
import BlogStripSection from "@/components/landing/BlogStripSection";
import { Hero, HowItWorks, Features, Households, Free, FinalCTA } from "@/components/home/Home";

export const metadata: Metadata = {
  alternates: { canonical: "https://getpawlo.app" },
};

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
        <ToolsSection />
        <BlogStripSection />
        <FinalCTA />
      </main>
      <StickyDownloadBar />
      <Footer />
    </>
  );
}
