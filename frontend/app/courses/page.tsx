"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CoursesPage = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (header && cards) {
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

      // Cards stagger animation
      gsap.fromTo(
        ".course-card",
        { y: 150, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.3,
          scrollTrigger: {
            trigger: cards,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const courses = [
    {
      id: 1,
      topic: "Digital Mastery",
      title: "AI Masterclass",
      description:
        "Comprehensive guide to leveraging AI tools across different industries. From basics to advanced implementations for business success.",
      image: "/AImasterclass.jpg",
      bulletPoints: [
        "AI tool ecosystem overview",
        "Industry-specific implementations",
        "Automation workflows",
        "Future-proofing strategies",
        "Hands-on project development",
      ],
      color: "from-blue-500 to-blue-700",
      accentColor: "bg-blue-500",
    },
    {
      id: 2,
      topic: "Cryptocurrency",
      title: "Crypto Mastery Course",
      description:
        "Master cryptocurrency trading, blockchain technology, and digital asset management. Learn proven strategies for navigating the crypto market.",
      image: "/Crypto.jpg",
      bulletPoints: [
        "Blockchain fundamentals & technology",
        "Trading strategies & risk management",
        "DeFi protocols & yield farming",
        "NFT creation & marketplace strategies",
        "Portfolio management & security",
      ],
      color: "from-orange-500 to-yellow-600",
      accentColor: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-screen py-20 px-6">
      {/* Header Section */}
      <div ref={headerRef} className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6"
        >
          <span className="text-lg font-montserrat text-gray-400 tracking-wider">
            PREMIUM DIGITAL EDUCATION
          </span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bebas text-white mb-8 tracking-wider">
          OUR COURSES
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 font-montserrat max-w-4xl mx-auto leading-relaxed">
          Transform your skills with our premium course collection. Each program
          is designed to accelerate your growth in the digital landscape.
        </p>
      </div>

      {/* Courses Grid */}
      <div ref={cardsRef} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-1 gap-16">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              className="course-card relative overflow-hidden rounded-3xl shadow-2xl lg:flex items-center h-[600px]"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* Full Background Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={course.image}
                  alt={`${course.title} - ${course.description}`}
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>

              {/* Gradient Overlay - AI content right, Crypto content left */}
              <div
                className={`absolute inset-0 z-10 ${
                  index % 2 === 0
                    ? "bg-gradient-to-l from-black/90 via-black/10 to-transparent"
                    : "bg-gradient-to-r from-black/90 via-black/10 to-transparent"
                }`}
              ></div>

              {/* Additional Color Overlay */}
              <div
                className={`absolute inset-0 z-15 bg-gradient-to-br ${course.color} opacity-10`}
              ></div>

              {/* Floating topic badge */}
              <div
                className={`absolute top-6 z-20 ${
                  index % 2 === 0 ? "right-6" : "left-6"
                }`}
              >
                <span
                  className={`${course.accentColor} text-white px-4 py-2 rounded-full text-sm font-montserrat font-semibold shadow-lg backdrop-blur-sm`}
                >
                  {course.topic}
                </span>
              </div>

              {/* Content Section */}
              <div
                className={`lg:w-1/2 p-8 lg:p-12 relative z-20 ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-4xl md:text-5xl font-bebas text-white mb-6 tracking-wider">
                    {course.title}
                  </h3>

                  <p className="text-lg text-gray-300 font-montserrat leading-relaxed mb-8">
                    {course.description}
                  </p>

                  {/* Bullet Points */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bebas text-white mb-4 tracking-wider">
                      WHAT YOU'LL LEARN:
                    </h4>
                    <ul className="space-y-3">
                      {course.bulletPoints.map((point, pointIndex) => (
                        <motion.li
                          key={pointIndex}
                          className="flex items-center text-gray-300 font-montserrat"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.5,
                            delay: pointIndex * 0.1,
                          }}
                          viewport={{ once: true }}
                        >
                          <div
                            className={`w-2 h-2 ${course.accentColor} rounded-full mr-4 flex-shrink-0`}
                          ></div>
                          {point}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Get Started Button */}
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`bg-gradient-to-r ${course.color} text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3`}
                  >
                    Get Started
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </motion.button>
                </motion.div>
              </div>

              {/* Empty space to show background image */}
              <div
                className={`lg:w-1/2 ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Call to Action */}
      <motion.div
        className="text-center mt-20 pt-16 border-t border-gray-800"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-bebas text-white mb-6 tracking-wider">
          READY TO START?
        </h2>
        <p className="text-xl text-gray-300 font-montserrat mb-8 max-w-2xl mx-auto">
          Join thousands of students who have transformed their careers with our
          premium courses.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black px-8 py-4 rounded-full font-montserrat font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Explore All Courses
        </motion.button>
      </motion.div>
    </div>
  );
};

export default CoursesPage;
