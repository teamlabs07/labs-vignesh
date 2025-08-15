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

const TestimonialsPage = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const grid = gridRef.current;
    const floating = floatingRef.current;

    if (header && grid && floating) {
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

      // Floating elements animation
      gsap.to(".floating-quote", {
        y: "+=20",
        rotation: "+=5",
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
      });

      // Parallax effect for background elements
      gsap.to(".parallax-bg", {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: grid,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Digital Entrepreneur",
      company: "TechStart Solutions",
      content:
        "The AI Masterclass completely transformed my business strategy. Revenue increased 400% in just 3 months!",
      rating: 5,
      course: "AI Masterclass",
      avatar: "/avatar1.jpg",
      size: "large", // large, medium, small
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "Crypto Trader",
      company: "BlockChain Ventures",
      content:
        "Crypto Mastery opened up incredible opportunities. My trading portfolio increased 300%.",
      rating: 5,
      course: "Crypto Mastery",
      avatar: "/avatar2.jpg",
      size: "medium",
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Digital Marketer",
      company: "MarketPro Agency",
      content:
        "These courses are pure gold. The strategies are practical and results come fast.",
      rating: 5,
      course: "AI Masterclass",
      avatar: "/avatar3.jpg",
      size: "small",
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Entrepreneur",
      company: "StartupLaunch Inc",
      content:
        "The AI Masterclass gave me the edge I needed. My business automation is now flawless.",
      rating: 5,
      course: "AI Masterclass",
      avatar: "/avatar4.jpg",
      size: "medium",
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "Crypto Investor",
      company: "Digital Assets Fund",
      content:
        "From beginner to profitable trader in 4 months. The course strategies actually work!",
      rating: 5,
      course: "Crypto Mastery",
      avatar: "/avatar5.jpg",
      size: "large",
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Freelancer",
      company: "Wilson Digital",
      content:
        "AI techniques boosted my productivity by 500%. Game-changing content.",
      rating: 5,
      course: "AI Masterclass",
      avatar: "/avatar6.jpg",
      size: "small",
    },
    {
      id: 7,
      name: "Rachel Green",
      role: "Course Creator",
      company: "EduTech Solutions",
      content:
        "These courses taught me how to scale my own education business. Incredible ROI!",
      rating: 5,
      course: "AI Masterclass",
      avatar: "/avatar7.jpg",
      size: "medium",
    },
    {
      id: 8,
      name: "Alex Kumar",
      role: "DeFi Developer",
      company: "CodeCraft Studios",
      content:
        "The crypto fundamentals and DeFi strategies have revolutionized my development approach.",
      rating: 5,
      course: "Crypto Mastery",
      avatar: "/avatar8.jpg",
      size: "small",
    },
  ];

  const getCardClasses = (size: string) => {
    switch (size) {
      case "large":
        return "lg:col-span-2 lg:row-span-2";
      case "medium":
        return "lg:col-span-1 lg:row-span-1";
      case "small":
        return "lg:col-span-1 lg:row-span-1";
      default:
        return "lg:col-span-1 lg:row-span-1";
    }
  };

  const getCourseColor = (course: string) => {
    switch (course) {
      case "AI Masterclass":
        return "from-blue-500 to-blue-700";
      case "Crypto Mastery":
        return "from-orange-500 to-yellow-600";
      default:
        return "from-gray-500 to-gray-700";
    }
  };

  return (
    <div className="min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Floating Background Elements */}
      <div ref={floatingRef} className="absolute inset-0 pointer-events-none">
        <div className="floating-quote absolute top-20 left-10 text-6xl text-white/5">
          "
        </div>
        <div className="floating-quote absolute top-40 right-20 text-8xl text-white/5">
          "
        </div>
        <div className="floating-quote absolute bottom-40 left-20 text-7xl text-white/5">
          "
        </div>

        {/* Parallax background shapes */}
        <div className="parallax-bg absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="parallax-bg absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-red-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="parallax-bg absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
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
            STUDENT SUCCESS STORIES
          </span>
        </motion.div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bebas text-white mb-8 tracking-wider">
          TESTIMONIALS
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 font-montserrat max-w-4xl mx-auto leading-relaxed">
          Real results from real students. Discover how our courses have
          transformed careers and changed lives across the digital landscape.
        </p>
      </div>

      {/* Stats Section */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-20 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
            15K+
          </div>
          <div className="text-gray-400 font-montserrat">Students</div>
        </div>
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
            98%
          </div>
          <div className="text-gray-400 font-montserrat">Satisfaction</div>
        </div>
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
            4.9
          </div>
          <div className="text-gray-400 font-montserrat">Rating</div>
        </div>
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
            500%
          </div>
          <div className="text-gray-400 font-montserrat">Avg Growth</div>
        </div>
      </motion.div>

      {/* Testimonials Grid */}
      <div ref={gridRef} className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className={`testimonial-card ${getCardClasses(
                testimonial.size
              )} relative group cursor-pointer`}
              whileHover={{
                scale: 1.02,
                y: -10,
                transition: { duration: 0.3 },
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 h-full relative overflow-hidden">
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${getCourseColor(
                    testimonial.course
                  )} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                {/* Course badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className={`bg-gradient-to-r ${getCourseColor(
                      testimonial.course
                    )} text-white px-3 py-1 rounded-full text-xs font-montserrat font-semibold`}
                  >
                    {testimonial.course}
                  </span>
                </div>

                {/* Quote icon */}
                <div className="text-4xl text-white/20 mb-4">"</div>

                {/* Content */}
                <div className="relative z-10">
                  <p
                    className={`text-gray-300 font-montserrat mb-6 leading-relaxed ${
                      testimonial.size === "large" ? "text-lg" : "text-base"
                    }`}
                  >
                    {testimonial.content}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1, duration: 0.3 }}
                        viewport={{ once: true }}
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ))}
                  </div>

                  {/* Profile */}
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-montserrat font-semibold">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <div className="text-white font-montserrat font-semibold">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-400 text-sm font-montserrat">
                        {testimonial.role} • {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Call to Action */}
      <motion.div
        className="text-center mt-20 pt-16 border-t border-gray-800 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-bebas text-white mb-6 tracking-wider">
          JOIN THE SUCCESS STORIES
        </h2>
        <p className="text-xl text-gray-300 font-montserrat mb-8 max-w-2xl mx-auto">
          Start your transformation today and become our next success story.
        </p>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Start Your Journey
        </motion.button>
      </motion.div>
    </div>
  );
};

export default TestimonialsPage;
