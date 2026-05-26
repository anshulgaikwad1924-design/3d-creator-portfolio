import React, { useRef, useState, useEffect } from "react";

const row1Original = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
];

const row2Original = [
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

// Tripled lists for seamless scroll wrapping
const row1Images = [...row1Original, ...row1Original, ...row1Original];
const row2Images = [...row2Original, ...row2Original, ...row2Original];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      
      // Math formula as requested: (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const calculatedOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculatedOffset);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="marquee"
      className="relative w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-3"
    >
      {/* Row 1: Moves right on scroll */}
      <div className="w-full overflow-hidden flex whitespace-nowrap">
        <div
          className="flex gap-3 px-1.5 transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: "transform",
          }}
        >
          {row1Images.map((src, idx) => (
            <div
              key={`row1-${idx}`}
              className="flex-shrink-0 w-[420px] h-[270px] select-none"
            >
              <img
                src={src}
                alt={`3D showcase ${idx % row1Original.length}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl border border-white/5 pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Moves left on scroll */}
      <div className="w-full overflow-hidden flex whitespace-nowrap">
        <div
          className="flex gap-3 px-1.5 transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: "transform",
          }}
        >
          {row2Images.map((src, idx) => (
            <div
              key={`row2-${idx}`}
              className="flex-shrink-0 w-[420px] h-[270px] select-none"
            >
              <img
                src={src}
                alt={`3D showcase duplicate ${idx % row2Original.length}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl border border-white/5 pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
