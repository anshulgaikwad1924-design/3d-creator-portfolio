import React from "react";
import FadeIn from "./FadeIn";

const servicesList = [
  {
    num: "01",
    name: "3D Modeling",
    desc: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.",
  },
  {
    num: "02",
    name: "Rendering",
    desc: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.",
  },
  {
    num: "03",
    name: "Motion Design",
    desc: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.",
  },
  {
    num: "04",
    name: "Branding",
    desc: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.",
  },
  {
    num: "05",
    name: "Web Design",
    desc: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative w-full bg-[#FFFFFF] text-[#0C0C0C] z-20 
        rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] 
        px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Heading: "Services" in #0C0C0C, font-black, uppercase, centered */}
        {/* Font size: clamp(3rem, 12vw, 160px). Margin bottom: mb-16 sm:mb-20 md:mb-28. */}
        <FadeIn delay={0} y={40} duration={0.8} el="h2" className="text-center">
          <span
            className="block font-black uppercase leading-none tracking-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Services
          </span>
        </FadeIn>

        {/* Vertical list of Services */}
        <div className="mt-16 sm:mt-20 md:mt-28 border-t border-[#0C0C0C]/15">
          {servicesList.map((service, index) => (
            <FadeIn
              key={service.num}
              delay={index * 0.1}
              y={30}
              duration={0.7}
              className="border-b border-[#0C0C0C]/15"
            >
              <div
                id={`service-item-${service.num}`}
                className="flex flex-col md:flex-row md:items-center gap-6 md:gap-14 py-8 sm:py-10 md:py-12 text-left"
              >
                {/* Horizontal left: Number */}
                <div
                  className="font-black text-[#0C0C0C] leading-none select-none min-w-[100px] sm:min-w-[130px] md:min-w-[160px]"
                  style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
                >
                  {service.num}
                </div>

                {/* Horizontal right: Stacked Name & description */}
                <div className="flex flex-col gap-2 sm:gap-3 flex-1">
                  <h3
                    className="font-medium uppercase tracking-wide leading-tight text-[#0C0C0C]"
                    style={{ fontSize: "clamp(1.1rem, 2.2vw, 2.1rem)" }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
                    style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)" }}
                  >
                    {service.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
