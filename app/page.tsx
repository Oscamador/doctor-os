import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyDoctor from "./components/WhyDoctor";
import Services from "./components/Services";
import Oscare from "./components/Oscare";
import Podcast from "./components/Podcast";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <WhyDoctor />
        <Services />
        <Oscare />
        <Podcast />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </>
  );
}