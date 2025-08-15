"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const LineAnimation = () => {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;

    if (line) {
      // Set initial state - line starts with 0 width
      gsap.set(line, { width: "0%" });

      // Create the animation with ScrollTrigger
      gsap.to(line, {
        width: "100%",
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: line,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    }

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="w-full py-10 flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="relative">
          {/* Line container */}
          <div className="w-full h-1 bg-gray-200/20 rounded-full overflow-hidden">
            {/* Animated line */}
            <div ref={lineRef} className="h-full bg-amber-50 rounded-full" />
          </div>

          {/* Decorative dots */}
          {/* <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-lg"></div>
          <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-pink-500 rounded-full shadow-lg"></div> */}
        </div>
      </div>
    </div>
  );
};

export default LineAnimation;
