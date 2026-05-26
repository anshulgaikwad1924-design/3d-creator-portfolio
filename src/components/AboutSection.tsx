import React from "react";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import ContactButton from "./ContactButton";

interface AboutSectionProps {
  onContactClick?: () => void;
}

export default function AboutSection({ onContactClick }: AboutSectionProps) {
  // Smooth scroll helper
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] select-none"
    >
      {/* 1. Corner Decorative 3D Images with precise positioning and animation directions */}
      
      {/* Top-left Moon: w-[120px] sm:w-[160px] md:w-[210px], top-[4%] left-[1%] sm:left-[2%] md:left-[4%] */}
      {/* FadeIn: delay 0.1, x -80, y 0, duration 0.9 */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="3D Moon Deco"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain pointer-events-none select-none filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        />
      </FadeIn>

      {/* Bottom-left 3D Object: w-[100px] sm:w-[140px] md:w-[180px], bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] */}
      {/* FadeIn: delay 0.25, x -80, y 0, duration 0.9 */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 w-[100px] sm:w-[140px] md:w-[180px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D object Deco"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain pointer-events-none select-none filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        />
      </FadeIn>

      {/* Top-right Lego: w-[120px] sm:w-[160px] md:w-[210px], top-[4%] right-[1%] sm:right-[2%] md:right-[4%] */}
      {/* FadeIn: delay 0.15, x 80, y 0, duration 0.9 */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="3D Lego Deco"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain pointer-events-none select-none filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        />
      </FadeIn>

      {/* Bottom-right 3D group: w-[130px] sm:w-[170px] md:w-[220px], bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] */}
      {/* FadeIn: delay 0.3, x 80, y 0, duration 0.9 */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 w-[130px] sm:w-[170px] md:w-[220px]"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D Group Deco"
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain pointer-events-none select-none filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        />
      </FadeIn>

      {/* 2. Main Content Wrapper */}
      <div className="relative z-20 flex flex-col items-center w-full max-w-[900px] text-center">
        {/* Heading: "About me" using .hero-heading gradient text, font-black, uppercase, leading-none, tracking-tight, centered. */}
        {/* Font size: clamp(3rem, 12vw, 160px). FadeIn: delay 0, y 40. */}
        <FadeIn delay={0} y={40} duration={0.8} el="h2">
          <span className="hero-heading block font-black uppercase leading-none tracking-tight text-center text-[3.8rem] sm:text-[7vw] md:text-[9vw] lg:text-[140px]" style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}>
            About me
          </span>
        </FadeIn>

        {/* Text paragraph space - Gap of 10 sm:14 md:16 below heading */}
        <div className="mt-10 sm:mt-14 md:mt-16 w-full max-w-[560px] mx-auto px-1 flex flex-col gap-6">
          <AnimatedText
            text="I'm Anshul Gaikwad, an engineering student at ST. vincent pallotti college of Engineering and technology, Nagpur, with a focus on building practical, real-world tech solutions."
            className="text-[#D7E2EA] font-medium leading-relaxed"
          />
          <AnimatedText
            text="I specialize in full-stack web development and AI-integrated systems."
            className="text-[#D7E2EA] font-medium leading-relaxed"
          />
          <AnimatedText
            text="I truly enjoy working with businesses. lets build something incredible together!"
            className="text-[#D7E2EA] font-medium leading-relaxed"
          />
        </div>

        {/* Contact button below - Gap of 16 sm:20 md:24 below paragraph */}
        <FadeIn delay={0.4} y={20} duration={0.8} className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton onClick={onContactClick || (() => handleScrollTo("projects"))} />
        </FadeIn>
      </div>
    </section>
  );
}
