"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";

interface HeroSectionProps {
  startAnimation?: boolean;
}

const HeroSection = ({ startAnimation = false }: HeroSectionProps) => {
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLSpanElement>(null);
  const jayasimTextRef = useRef<HTMLSpanElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Check on mount and resize
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Only run animation if startAnimation is true
    if (!startAnimation) return;

    const image = imageRef.current;
    const textContainer = textRef.current;
    const textContent = textContentRef.current;
    const jayasimText = jayasimTextRef.current;

    if (image && textContainer && textContent && jayasimText) {
      // Create GSAP timeline for coordinated animation
      const tl = gsap.timeline({ delay: 0.5 });

      // Set initial states for text (same for both mobile and desktop)
      gsap.set([jayasimText, textContent], { y: 100, opacity: 0 });
      gsap.set(textContainer, { overflow: "hidden" });

      if (isMobile) {
        // Mobile Animation: Full screen to scaled down
        gsap.set(image, {
          scale: 2.5,
          y: 0,
          zIndex: -1,
        });

        // Animate image scaling down and moving to final position
        tl.to(image, {
          scale: 1,
          y: 0,
          duration: 2.5,
          ease: "power2.inOut",
        });
      } else {
        // Desktop Animation: Start higher and move down
        gsap.set(image, { y: -100 });

        // Animate image moving down 150px
        tl.to(image, {
          y: 150,
          duration: 2,
          ease: "power2.inOut",
        });
      }

      // Text animation (same for both mobile and desktop)
      tl.to(
        [jayasimText, textContent],
        {
          y: 0,
          opacity: 1,
          duration: 2,
          ease: "power2.inOut",
          stagger: 0.2, // Slight stagger for a more polished effect
        },
        "<" // Start at the same time as previous animation
      );
    }
  }, [isMobile, startAnimation]);

  return (
    <div className="relative min-h-screen pt-16 md:pt-16 flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Text */}
      <div
        ref={textRef}
        className="relative h-48 md:h-96 flex flex-col items-center justify-center -mb-20 md:-mb-80"
      >
        <span
          ref={jayasimTextRef}
          className="text-2xl md:text-4xl lg:text-6xl font-bebas text-[#ffffff] tracking-wider transform-gpu mb-2 md:mb-4"
          style={{
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          JAYASIM'S
        </span>
        <span
          ref={textContentRef}
          className="text-8xl md:text-8xl lg:text-[300px] font-bebas text-[#ffffff] tracking-wider transform-gpu"
          style={{
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          L . A . B . S
        </span>
      </div>

      {/* Hero Image */}
      <div ref={imageRef} className="relative z-10 mb-2 transform-gpu">
        {/* Hero Image */}
        <div className="w-[calc(100vw-40px)] h-[60vh] md:h-[150vh] rounded-2xl shadow-2xl overflow-hidden">
          <Image
            src="/Landing.png"
            alt="Hero Image"
            width={1600}
            height={889}
            className="w-full h-full object-contain"
            priority
          />
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs for visual appeal */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div> */}
    </div>
  );
};

export default HeroSection;
