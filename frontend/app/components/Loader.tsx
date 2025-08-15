"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

const Loader = ({ onComplete }: LoaderProps) => {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const jayasimTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const text = textRef.current;

    if (loader && text) {
      // Create GSAP timeline for loader animation
      const tl = gsap.timeline();

      // Set initial state for the main container
      gsap.set(text, {
        background: "linear-gradient(90deg, transparent 0%, transparent 100%)",
        backgroundClip: "text",
        webkitBackgroundClip: "text",
        color: "transparent",
      });

      // Animate the entire container fill from left to right
      tl.to(text, {
        background: "linear-gradient(90deg, #ffffff 0%, #ffffff 100%)",
        duration: 2,
        ease: "power2.inOut",
      })
        // Fade out the entire loader
        .to(loader, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: () => {
            onComplete();
          },
        });
    }
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]"
    >
      <div
        ref={textRef}
        className="flex flex-col items-center justify-center font-bebas tracking-wider"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, transparent 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          border: "2px solid #ffffff",
          WebkitTextStroke: "2px #ffffff",
        }}
      >
        <div
          ref={jayasimTextRef}
          className="text-3xl md:text-5xl lg:text-7xl mb-2 md:mb-4"
        >
          JAYASIM'S
        </div>
        <div className="text-8xl md:text-9xl lg:text-[200px]">
          L . A . B . S
        </div>
      </div>
    </div>
  );
};

export default Loader;
