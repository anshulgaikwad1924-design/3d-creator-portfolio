import React from "react";
import FadeIn from "./FadeIn";
import Magnet from "./Magnet";
import ContactButton from "./ContactButton";

interface HeroSectionProps {
  onContactClick?: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  // Smooth scroll helper
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] w-full flex flex-col justify-between overflow-x-clip bg-[#0C0C0C]"
      style={{ backgroundColor: "#0C0C0C" }}
    >
      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} duration={0.8} el="nav">
        <div className="flex justify-between items-center w-full px-6 md:px-10 pt-6 md:pt-8">
          <button
            onClick={() => handleScrollTo("about")}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => handleScrollTo("services")}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={() => handleScrollTo("projects")}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={onContactClick || (() => handleScrollTo("about"))}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
          >
            Contact
          </button>
        </div>
      </FadeIn>

      {/* 2. Portrait - Absolutely Centered */}
      <FadeIn
        delay={0.6}
        y={30}
        duration={1.0}
        className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full h-full flex justify-center items-end"
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
            alt="Anshul - 3D Creator Portrait"
            referrerPolicy="no-referrer"
            className="w-full object-contain select-none pointer-events-none"
            style={{ maxHeight: "80vh" }}
          />
        </Magnet>
      </FadeIn>

      {/* 3. Hero Heading */}
      <div className="relative z-20 w-full overflow-hidden mt-6 sm:mt-4 md:-mt-5 px-6 md:px-10 select-none pointer-events-none">
        <FadeIn delay={0.15} y={40} duration={0.9} el="h1">
          <span className="hero-heading block text-center font-black uppercase tracking-[-0.05em] leading-none whitespace-nowrap w-full text-[11.5vw] sm:text-[12.5vw] md:text-[13.5vw] lg:text-[14.5vw]">
            Hi, i&apos;m anshul
          </span>
        </FadeIn>
      </div>

      {/* 4. Bottom bar */}
      <div className="relative z-20 flex justify-end items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 mt-auto">
        {/* Right Button */}
        <FadeIn delay={0.5} y={20} duration={0.8}>
          <ContactButton onClick={onContactClick || (() => handleScrollTo("about"))} />
        </FadeIn>
      </div>
    </section>
  );
}
