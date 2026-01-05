import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import IntroOverlay from "./components/IntroOverlay";
import HeroPhone from "./components/HeroPhone";
import MissionVisionSection from "./components/MissionVisionSection";
import StagesSection from "./components/StagesSection";
import Services from "./components/Services";
import PortfolioSection from "./components/PortfolioSection";
import TechStackWave from "./components/TechStackWave";
import TeamSection from "./components/TeamSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3600); // close after intro
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Reveal-on-scroll
    const revealElements = document.querySelectorAll(".reveal");

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18 }
      );

      revealElements.forEach((el) => observer.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    // Parallax hero + orbits
    const phoneWrap = document.querySelector(".hero-phone-wrap");
    const orbits = document.querySelectorAll(".bg-orbit");

    const handlePointerMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      if (phoneWrap) {
        phoneWrap.style.transform = `translate3d(${x * 8}px, ${y * 6}px, 0)`;
      }

      orbits.forEach((orbit, index) => {
        const depth = (index + 1) * 4;
        orbit.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <>
      {/* Background gradient orbs */}
      <div className="bg-orbit bg-orbit-1"></div>
      <div className="bg-orbit bg-orbit-2"></div>
      <div className="bg-orbit bg-orbit-3"></div>

      {showIntro && <IntroOverlay />}

      <Navbar />

      <main>
        <HeroPhone />
        <MissionVisionSection />
        <StagesSection />
        <Services />
        <PortfolioSection />
        <TechStackWave />
        <TeamSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
};

export default App;
