import LandingNav from "./components/LandingNav";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./styles/landing.css";
import "./styles/hero.css";
import "./styles/hero-dashboard.css";
import "./styles/hero-cards.css";
import "./styles/hero-compare.css";

export default function Landing() {
  return (
    <div className="landing">
      <LandingNav />
      <main>
        <Hero />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}