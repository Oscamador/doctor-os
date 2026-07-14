import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyDoctor from "./components/WhyDoctor";
import Services from "./components/Services";
import Oscare from "./components/Oscare";
import Podcast from "./components/Podcast";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Technology from "./components/Technology";
import Benefits from "./components/Benefits";
import Ecosystem from "./components/Ecosystem";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <WhyDoctor />
        <Services />
        <Oscare />
      
        <Benefits />

        <Ecosystem />

        <Podcast />

        <Testimonials />

        <CTA />
      </main>

      <Footer />
    </>
  );
}