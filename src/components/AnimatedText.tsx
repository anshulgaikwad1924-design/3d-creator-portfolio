import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className = "" }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Hook scroll progress relative to target element view offset
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  
  // Calculate total characters (ignoring spaces for exact letter index, or including them)
  const totalChars = text.length;

  let charCount = 0;

  return (
    <p
      ref={containerRef}
      className={`text-center flex flex-wrap justify-center ${className}`}
    >
      {words.map((word, wordIndex) => {
        const chars = word.split("");
        
        return (
          <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0">
            {chars.map((char, charIndex) => {
              const globalIndex = charCount;
              charCount++;
              
              // Calculate specific animation window for this character
              // Stagger start scroll progression and allow smooth overlapping fade
              const startScroll = (globalIndex / totalChars) * 0.85;
              const endScroll = Math.min(1.0, startScroll + 0.15);
              
              // Use transform on scrollYProgress
              // Need to use an intermediate component to avoid calling hooks inside maps (React Rules of Hooks)
              return (
                <CharacterSpan
                  key={charIndex}
                  char={char}
                  scrollYProgress={scrollYProgress}
                  start={startScroll}
                  end={endScroll}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
}

interface CharacterSpanProps {
  key?: React.Key;
  char: string;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
}

function CharacterSpan({ char, scrollYProgress, start, end }: CharacterSpanProps) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block select-none">
      {/* Invisible size placeholder to preserve document flow */}
      <span className="opacity-0 select-none pointer-events-none" aria-hidden="true">
        {char}
      </span>
      {/* Real animated character layered on top */}
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}
