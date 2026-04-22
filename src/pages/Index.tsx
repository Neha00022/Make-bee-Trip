import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Discovery } from "@/components/Discovery";
import { Destinations } from "@/components/Destinations";
import { Experience } from "@/components/Experience";
import { Features } from "@/components/Features";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { CTA } from "@/components/CTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollBee } from "@/components/ScrollBee";

const Index = () => {
  return (
    <main className="relative">
      <ScrollBee />
      <Navbar />
      <Hero />
      <Intro />
      <Discovery />
      <Destinations />
      <Experience />
      <Features />
      <WhyUs />
      <Testimonials />
      <Pricing />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
