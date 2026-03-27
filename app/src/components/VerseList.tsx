"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  verses: string[];
  targetVerse?: number;
}

export default function VerseList({ verses, targetVerse }: Props) {
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const verseRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // We only set the highlight if there is a valid targetVerse
    if (targetVerse && targetVerse > 0 && targetVerse <= verses.length) {
      setHighlighted(targetVerse);
      
      // Delay scrolling slightly to let the page render safely
      const scrollTimer = setTimeout(() => {
        const el = verseRefs.current[targetVerse - 1];
        if (el) {
          const yOffset = -100; // offset slightly so it's not sticked to the top
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);

      // Remove highlight exactly after 5 seconds
      const timer = setTimeout(() => {
        setHighlighted(null);
      }, 5000);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(timer);
      };
    }
  }, [targetVerse, verses.length]);

  return (
    <article className="space-y-4 md:space-y-6">
      {verses.map((text: string, index: number) => {
        const match = text.match(/^(\d+)\.\s*(.*)/);
        const verseNumStr = match ? match[1] : (index + 1).toString();
        const verseText = match ? match[2] : text;
        const verseNum = parseInt(verseNumStr, 10);
        
        const isHighlighted = highlighted === verseNum;

        return (
          <div 
            key={index} 
            ref={(el) => { verseRefs.current[index] = el; }} // Keep track of the nodes
            className={`relative group p-4 md:p-6 -mx-4 md:-mx-6 rounded-2xl transition-all duration-[2000ms] ${
              isHighlighted 
                ? "bg-secondary/20 shadow-[inset_4px_0_0_0_rgb(var(--color-secondary))] scale-[1.02] z-10" 
                : "bg-transparent scale-100"
            }`}
          >
            <div className="flex gap-4 md:gap-6">
              <span 
                className={`font-inter text-xs md:text-sm mt-1.5 shrink-0 w-4 md:w-6 transition-colors duration-1000 ${
                  isHighlighted ? "text-secondary font-bold" : "text-outline-variant"
                }`}
              >
                {verseNum}
              </span>
              <p 
                className={`font-noto-serif text-lg md:text-xl leading-relaxed tracking-[0.01em] transition-colors duration-1000 ${
                  isHighlighted ? "text-on-surface font-medium" : "text-on-surface/90"
                }`}
              >
                {verseText}
              </p>
            </div>
          </div>
        );
      })}
    </article>
  );
}
