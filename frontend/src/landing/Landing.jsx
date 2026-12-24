import LandingNav from "./components/LandingNav";
import Hero from "./components/Hero";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./styles/landing.css";
import "./styles/hero.css";
import "./styles/hero-dashboard.css";
import "./styles/hero-cards.css";
import "./styles/hero-compare.css";
import "./styles/testimonials.css";

export default function Landing() {
  return (
    <div className="landing">
      <LandingNav />
      <main>
        <Hero />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}