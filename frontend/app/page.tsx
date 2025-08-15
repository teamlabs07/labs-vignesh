"use client";

import { useState } from "react";
import HeroSection from "./components/HeroSection";
import LineAnimation from "./components/LineAnimation";
import AboutSection from "./components/AboutSection";
import Loader from "./components/Loader";
import CoursesPage from "./courses/page";
import TestimonialsPage from "./testimonials/page";
import FocusPage from "./focus/page";

export default function Home() {
  const [isLoaderComplete, setIsLoaderComplete] = useState(false);

  const handleLoaderComplete = () => {
    setIsLoaderComplete(true);
  };

  return (
    <main>
      {!isLoaderComplete && (
        <>
          <Loader onComplete={handleLoaderComplete} />
          {/* Full screen overlay to prevent footer visibility during loader */}
          <div className="fixed inset-0 bg-[#111111] z-40" />
        </>
      )}
      {isLoaderComplete && (
        <>
          <HeroSection startAnimation={isLoaderComplete} />
          <LineAnimation />
          <AboutSection />
          <CoursesPage />
          <TestimonialsPage />
          <FocusPage />
        </>
      )}
    </main>
  );
}
