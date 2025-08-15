"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FocusPage = () => {
  const orbitalRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orbital = orbitalRef.current;
    const center = centerRef.current;
    const header = headerRef.current;

    if (orbital && center && header) {
      // Header animation
      gsap.fromTo(
        header,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      // Center text animation
      gsap.fromTo(
        center,
        { scale: 0, opacity: 0, rotation: -180 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: orbital,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Orbital cards animation
      gsap.fromTo(
        ".focus-card",
        {
          scale: 0,
          opacity: 0,
          rotation: 45,
          y: 100,
        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          y: 0,
          duration: 1.2,
          ease: "back.out(1.4)",
          stagger: {
            amount: 0.8,
            from: "random",
          },
          scrollTrigger: {
            trigger: orbital,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const focusItems = [
    {
      id: 1,
      title: "REAL-WORLD SKILLS",
      description:
        "Practical knowledge that directly applies to your career growth",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      color: "from-yellow-500 to-orange-600",
      position:
        "bottom-120 left-140 transform -translate-x-1/2 -translate-y-1/2",
    },
    {
      id: 2,
      title: "ON-DEMAND COURSE VIDEOS",
      description: "Learn at your own pace with lifetime access to content",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1a3 3 0 000-6h-1m1 6V4a3 3 0 000 6M9 10v3a3 3 0 003 3m3-6h1a3 3 0 000-6h-1m1 6V4a3 3 0 000 6m-1 6v3a3 3 0 003-3M15 7v3a3 3 0 01-3 3H9"
          />
        </svg>
      ),
      color: "from-blue-500 to-cyan-600",
      position: "top-1/3 left-140 transform translate-x-1/2 -translate-y-1/2",
    },
    {
      id: 3,
      title: "EFFECTIVE FORMAT",
      description: "Structured learning paths designed for maximum retention",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
          />
        </svg>
      ),
      color: "from-green-500 to-emerald-600",
      position: "top-130 right-0 transform translate-x-1/2 translate-y-1/2",
    },
    {
      id: 4,
      title: "STUDENT SATISFACTION",
      description: "98% satisfaction rate with ongoing support and community",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
      color: "from-pink-500 to-rose-600",
      position: "top-140 left-1/8 transform -translate-x-1/2 translate-y-1/2",
    },
    {
      id: 5,
      title: "COMPLETION CERTIFICATE",
      description: "Industry-recognized certificates to boost your credibility",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
      color: "from-purple-500 to-indigo-600",
      position:
        "bottom-130 right-80 transform -translate-x-1/2 -translate-y-1/2",
    },
    {
      id: 6,
      title: "EXPERT INSTRUCTORS",
      description:
        "Learn from industry leaders with years of real-world experience",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      color: "from-teal-500 to-cyan-600",
      position: "bottom-1/2 left-0 transform -translate-x-1/2 translate-y-1/2",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Parallax background shapes */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-red-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header Section */}
      <div ref={headerRef} className="text-center mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <span className="text-lg font-montserrat text-gray-400 tracking-wider">
            OUR COMMITMENT TO EXCELLENCE
          </span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bebas text-white mb-8 tracking-wider">
          WHAT WE FOCUS ON
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 font-montserrat max-w-4xl mx-auto leading-relaxed">
          Our educational philosophy centers around five core principles that
          ensure maximum learning impact and career transformation for every
          student.
        </p>
      </div>

      {/* Main Orbital Section */}
      <div className="py-32 px-6 relative">
        {/* Orbital Layout */}
        <div ref={orbitalRef} className="relative max-w-6xl mx-auto">
          {/* Central Hub */}
          <div
            ref={centerRef}
            className="absolute hidden md:block md:top-1/2 md:left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bebas text-white tracking-wider">
                  LABS
                </div>
                <div className="text-xs text-gray-400 font-montserrat">
                  EDUCATION
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:block relative w-[600px] h-[600px] lg:w-[700px] lg:h-[700px] mx-auto">
            {focusItems.map((item, index) => (
              <motion.div
                key={item.id}
                className={`focus-card absolute ${item.position} z-10`}
                whileHover={{
                  transition: { duration: 0.3 },
                }}
              >
                <div className="w-48 lg:w-56 group cursor-pointer">
                  <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 relative overflow-hidden">
                    {/* Background gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                    ></div>

                    {/* Icon */}
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300`}
                    >
                      {item.icon}
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-lg font-bebas text-white mb-2 tracking-wider leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-300 font-montserrat leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Hover glow effect */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
                    ></div>
                  </div>

                  {/* Connection Line to Center */}
                  <div className="absolute top-1/2 left-1/2 w-px h-20 bg-gradient-to-t from-gray-700 to-transparent transform -translate-x-1/2 -translate-y-full opacity-30"></div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden space-y-8 max-w-sm mx-auto">
            {focusItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="focus-card relative z-10"
                whileHover={{
                  transition: { duration: 0.3 },
                }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-full group cursor-pointer">
                  <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 relative overflow-hidden">
                    {/* Background gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                    ></div>

                    {/* Icon */}
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300`}
                    >
                      {item.icon}
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-base font-bebas text-white mb-2 tracking-wider leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-300 font-montserrat leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Hover glow effect */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
                    ></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Orbital Rings - Desktop Only */}
          <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="w-[500px] h-[500px] lg:w-[600px] lg:h-[600px] border border-gray-800/30 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] lg:w-[480px] lg:h-[480px] border border-gray-700/20 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] lg:w-[360px] lg:h-[360px] border border-gray-600/10 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Additional Benefits Section */}
      {/* <motion.div
        className="max-w-4xl mx-auto mt-32 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bebas text-white mb-6 tracking-wider">
            WHY STUDENTS CHOOSE LABS
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-xl font-bebas text-white mb-4 tracking-wider">
              INDUSTRY-FOCUSED CURRICULUM
            </h3>
            <p className="text-gray-300 font-montserrat leading-relaxed">
              Every course is designed with input from industry experts to
              ensure you learn exactly what employers are looking for.
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-bebas text-white mb-4 tracking-wider">
              ACCELERATED LEARNING
            </h3>
            <p className="text-gray-300 font-montserrat leading-relaxed">
              Our proven methodology helps you master complex concepts faster
              than traditional education methods.
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl mb-4">🚀</div>
            <h3 className="text-xl font-bebas text-white mb-4 tracking-wider">
              CAREER TRANSFORMATION
            </h3>
            <p className="text-gray-300 font-montserrat leading-relaxed">
              Our graduates consistently report significant career advancement
              and income increases within months of completion.
            </p>
          </motion.div>

          <motion.div
            className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl mb-4">🤝</div>
            <h3 className="text-xl font-bebas text-white mb-4 tracking-wider">
              LIFETIME SUPPORT
            </h3>
            <p className="text-gray-300 font-montserrat leading-relaxed">
              Join a community of learners and get ongoing support even after
              course completion.
            </p>
          </motion.div>
        </div>
      </motion.div> */}

      {/* Bottom Call to Action */}
      <motion.div
        className="text-center mt-20 pt-16 border-t border-gray-800 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-bebas text-white mb-6 tracking-wider">
          READY TO EXPERIENCE THE DIFFERENCE?
        </h2>
        <p className="text-xl text-gray-300 font-montserrat mb-8 max-w-2xl mx-auto">
          Join thousands of students who have transformed their careers with our
          focused approach to digital education.
        </p>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Explore Our Courses
        </motion.button>
      </motion.div>
    </div>
  );
};

export default FocusPage;
