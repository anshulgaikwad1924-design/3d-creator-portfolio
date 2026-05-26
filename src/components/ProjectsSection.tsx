import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import FadeIn from "./FadeIn";
import LiveProjectButton from "./LiveProjectButton";

interface Project {
  num: string;
  category: string;
  name: string;
  imgCol1_1: string;
  imgCol1_2: string;
  imgCol2: string;
  link: string;
  desc: string;
}

const projectsList: Project[] = [
  {
    num: "01",
    category: "Client",
    name: "Nextlevel Studio",
    imgCol1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    imgCol1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    imgCol2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    link: "https://nextlevel.studio",
    desc: "A fully immersive web interface crafted with high-fidelity custom shaders and procedural 3D elements for a next-generation creative network.",
  },
  {
    num: "02",
    category: "Personal",
    name: "Aura Brand Identity",
    imgCol1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    imgCol1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    imgCol2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    link: "https://aura.design",
    desc: "A complete design ecosystem including brand books, tactile physical product boxes, and photorealistic spatial motion loops exploring neon light interactions.",
  },
  {
    num: "03",
    category: "Client",
    name: "Solaris Digital",
    imgCol1_1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    imgCol1_2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    imgCol2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    link: "https://solaris.agency",
    desc: "An organic interactive system highlighting solar transitions, using real-time atmospheric textures and responsive geometric rendering blocks.",
  },
];

export default function ProjectsSection() {
  const [activePreview, setActivePreview] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative w-full bg-[#0C0C0C] z-30 pb-32
        rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] 
        -mt-10 sm:-mt-12 md:-mt-14 pt-20 px-4 sm:px-6 md:px-8"
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Heading: "Project" using .hero-heading gradient text, same as other headings. */}
        <FadeIn delay={0} y={40} duration={0.8} el="h2" className="text-center mb-16 sm:mb-20">
          <span
            className="hero-heading block font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Project
          </span>
        </FadeIn>

        {/* 3 Stacking Cards Stack Container */}
        <div className="flex flex-col gap-[15vh]">
          {projectsList.map((project, index) => {
            const total = projectsList.length;
            const targetScale = 1 - (total - 1 - index) * 0.03;
            const offsetTop = index * 28;

            return (
              <ProjectCardTrack
                key={project.num}
                project={project}
                index={index}
                targetScale={targetScale}
                offsetTop={offsetTop}
                onOpenPreview={(p) => setActivePreview(p)}
              />
            );
          })}
        </div>
      </div>

      {/* Aesthetic Lightbox Preview Modal overlay (anti-popups fallback for iframe) */}
      {activePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#0C0C0C] border border-[#D7E2EA]/30 rounded-3xl overflow-hidden p-6 md:p-8 flex flex-col gap-6">
            <button
              onClick={() => setActivePreview(null)}
              className="absolute top-4 right-4 text-[#D7E2EA] hover:opacity-70 text-2xl font-light focus:outline-none cursor-pointer"
              aria-label="Close Preview"
            >
              ✕
            </button>
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {activePreview.category} Project {activePreview.num}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-[#D7E2EA] uppercase">
                {activePreview.name}
              </h3>
            </div>

            {/* Slider/Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[350px] md:h-[420px] overflow-y-auto">
              <img
                src={activePreview.imgCol1_1}
                alt="Highlight 1"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl border border-white/10"
              />
              <img
                src={activePreview.imgCol2}
                alt="Highlight 2"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-2xl border border-white/10 col-span-1 md:col-span-2"
              />
            </div>
            <p className="text-sm md:text-base font-light text-[#D7E2EA]/80 leading-relaxed text-left">
              {activePreview.desc}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setActivePreview(null)}
                className="px-6 py-2 border border-[#D7E2EA] rounded-full text-[#D7E2EA] text-sm uppercase font-medium hover:bg-[#D7E2EA]/10 cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface ProjectCardTrackProps {
  key?: React.Key;
  project: Project;
  index: number;
  targetScale: number;
  offsetTop: number;
  onOpenPreview: (project: Project) => void;
}

function ProjectCardTrack({
  project,
  index,
  targetScale,
  offsetTop,
  onOpenPreview,
}: ProjectCardTrackProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the scroll state of this card container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Trigger when this element starts entering sticky view state until it exits
    offset: ["start start", "end start"],
  });

  // Scale down from 1 to targetScale as we scroll past it
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[75vh] sm:h-[80vh] md:h-[90vh] flex items-start justify-center"
    >
      {/* Sticky Card Wrapper */}
      <motion.div
        className="sticky w-full origin-top"
        style={{
          top: `calc(${96 + offsetTop}px)`,
          scale,
        }}
      >
        <div
          id={`project-card-${project.num}`}
          className="w-full bg-[#0C0C0C] border-2 border-[#D7E2EA] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] p-5 sm:p-7 md:p-10 shadow-2xl mr-auto ml-auto"
        >
          {/* Top Row: Number, category label, project name, and Live Project Button */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#D7E2EA]/15 pb-6">
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Huge Number styling */}
              <span
                className="font-black text-[#D7E2EA] leading-none select-none"
                style={{ fontSize: "clamp(2.5rem, 6vw, 80px)" }}
              >
                {project.num}
              </span>
              <div className="flex flex-col text-left">
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                  {project.category}
                </span>
                <h3 className="text-xl sm:text-2.5xl md:text-3.5xl font-semibold uppercase tracking-wide text-[#D7E2EA]">
                  {project.name}
                </h3>
              </div>
            </div>

            {/* Live Project Button to open lightbox */}
            <LiveProjectButton onClick={() => onOpenPreview(project)} />
          </div>

          {/* Bottom Row Image Grid: Col1 has 2 stacked, Col2 has 1 tall item */}
          <div className="flex gap-4 sm:gap-6 md:gap-8 w-full mt-6 md:mt-8">
            {/* Column 1 (40% width) */}
            <div className="w-[40%] flex flex-col gap-3 sm:gap-5">
              <img
                src={project.imgCol1_1}
                alt={`${project.name} layout 1`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full object-cover rounded-[20px] sm:rounded-[36px] md:rounded-[48px] border border-white/5 select-none pointer-events-none transition-all duration-300 hover:scale-[1.01]"
                style={{ height: "clamp(130px, 16vw, 230px)" }}
              />
              <img
                src={project.imgCol1_2}
                alt={`${project.name} layout 2`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full object-cover rounded-[20px] sm:rounded-[36px] md:rounded-[48px] border border-white/5 select-none pointer-events-none transition-all duration-300 hover:scale-[1.01]"
                style={{ height: "clamp(160px, 22vw, 340px)" }}
              />
            </div>

            {/* Column 2 (60% width) */}
            <div className="w-[60%] flex">
              <img
                src={project.imgCol2}
                alt={`${project.name} master mockup`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover rounded-[20px] sm:rounded-[36px] md:rounded-[48px] border border-white/5 select-none pointer-events-none transition-all duration-300 hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
