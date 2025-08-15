"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaPlay,
  FaStar,
  FaDownload,
  FaCertificate,
  FaUsers,
  FaClock,
  FaGraduationCap,
  FaBitcoin,
  FaEthereum,
  FaChartLine,
} from "react-icons/fa";
import CourseModules from "../components/CourseModules";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CryptoMasterclassPage() { 
  const [showTrailer, setShowTrailer] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const curriculumRef = useRef<HTMLDivElement>(null);
  const CRYPTO_COURSE_ID = "2862ef99-be67-45d7-b6e5-a135ec3fc7e5";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        ".hero-content",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );

      // Stats animation
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
          },
        }
      );

      // Curriculum animation
      gsap.fromTo(
        ".module-item",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: curriculumRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []); 

  const testimonials = [
    {
      name: "Alex Mitchell",
      role: "Full-time Trader",
      content:
        "This course transformed my trading completely. Went from losing money to consistent 40% monthly returns!",
      rating: 5,
      initial: "A",
    },
    {
      name: "Sarah Chen",
      role: "Investment Advisor",
      content:
        "The technical analysis section alone is worth the entire course price. Incredibly detailed and practical.",
      rating: 5,
      initial: "S",
    },
    {
      name: "Miguel Rodriguez",
      role: "Crypto Investor",
      content:
        "Finally learned how to read charts properly. My success rate increased from 30% to 75% in just 2 months!",
      rating: 5,
      initial: "M",
    },
    {
      name: "Jennifer Kim",
      role: "Portfolio Manager",
      content:
        "The DeFi strategies helped me diversify my portfolio and achieve passive income streams. Game-changer!",
      rating: 5,
      initial: "J",
    },
    {
      name: "David Thompson",
      role: "Software Engineer",
      content:
        "As a complete beginner, this course made crypto trading accessible. Now I trade confidently every day.",
      rating: 5,
      initial: "D",
    },
    {
      name: "Lisa Wang",
      role: "Business Owner",
      content:
        "The psychology module was crucial. Learned to control emotions and stick to my strategy. 10x my portfolio!",
      rating: 5,
      initial: "L",
    },
  ];

  const faqs = [
    {
      question: "Is this course suitable for complete beginners?",
      answer:
        "Absolutely! This course starts from the very basics of blockchain and cryptocurrency, then progressively builds up to advanced trading strategies. No prior experience needed.",
    },
    {
      question: "How much money do I need to start trading?",
      answer:
        "You can start with as little as $100 to practice the strategies. The course focuses on percentage gains and risk management, so the principles work regardless of your starting capital.",
    },
    {
      question: "Will I have lifetime access to the content?",
      answer:
        "Yes! You get lifetime access to all video lessons, worksheets, resources, and any future updates to the course content.",
    },
    {
      question: "Do I get a certificate of completion?",
      answer:
        "Yes! You'll receive a digital certificate upon completion that you can share on LinkedIn and add to your professional profile.",
    },
    {
      question: "How long does it take to complete the course?",
      answer:
        "The course contains 9+ hours of content across 5 modules. Most students complete it within 3-4 weeks while actively practicing the strategies.",
    },
    {
      question: "Can this really help me make consistent profits?",
      answer:
        "If you follow the strategies, practice proper risk management, and maintain discipline, you will significantly improve your trading results. Remember, all trading involves risk.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      {/* Video Trailer Modal */}
      {showTrailer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowTrailer(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-gray-900 rounded-2xl p-6 max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bebas text-white">Course Preview</h3>
              <button
                onClick={() => setShowTrailer(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <FaPlay className="text-4xl text-blue-400 mb-4 mx-auto" />
                <p className="text-gray-400">
                  Course trailer video would play here
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Hero Section */}
      <div ref={heroRef} className="relative pt-24 pb-16 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-orange-500/30 to-yellow-500/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="hero-content">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <span className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-montserrat font-semibold">
                  CRYPTO MASTERY
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 leading-tight">
                Master Crypto:
                <br />
                <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Trading & Investing
                </span>
              </h1>

              <p className="text-xl text-gray-300 font-montserrat leading-relaxed mb-8 max-w-lg">
                Learn professional crypto trading strategies, technical
                analysis, and DeFi protocols. Build long-term wealth and achieve
                financial freedom through cryptocurrency.
              </p>

              {/* Course Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <FaClock className="text-orange-400" />
                  <span className="font-montserrat text-gray-300">
                    9+ Hours of content
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaGraduationCap className="text-orange-400" />
                  <span className="font-montserrat text-gray-300">
                    5 Modules
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCertificate className="text-orange-400" />
                  <span className="font-montserrat text-gray-300">
                    Certificate Included
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-orange-500 to-yellow-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Join Now - $197
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowTrailer(true)}
                  className="border border-white/20 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
                >
                  <FaPlay className="text-orange-400" />
                  Watch Trailer
                </motion.button>
              </div>
            </div>

            {/* Right Content - Course Preview */}
            <div className="hero-content">
              <div className="relative">
                {/* Course Preview Card */}
                <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                  {/* Video Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowTrailer(true)}
                      className="relative z-10 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
                    >
                      <FaPlay className="text-white text-xl ml-1" />
                    </motion.button>
                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-white text-sm font-montserrat">
                        Course Preview
                      </span>
                    </div>
                  </div>

                  {/* Course Info */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 font-montserrat">
                        Students Enrolled
                      </span>
                      <span className="text-white font-montserrat font-semibold">
                        8,500+
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 font-montserrat">
                        Course Rating
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="text-sm" />
                          ))}
                        </div>
                        <span className="text-white font-montserrat font-semibold">
                          4.8 (750+ Reviews)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 font-montserrat">
                        Success Rate
                      </span>
                      <span className="text-white font-montserrat font-semibold">
                        87%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div ref={statsRef} className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                8.5K+
              </div>
              <div className="text-gray-400 font-montserrat">
                Successful Traders
              </div>
            </div>
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                4.8+
              </div>
              <div className="text-gray-400 font-montserrat">Course Rating</div>
            </div>
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                9+
              </div>
              <div className="text-gray-400 font-montserrat">Hours Content</div>
            </div>
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                87%
              </div>
              <div className="text-gray-400 font-montserrat">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Problems Section */}
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bebas text-white mb-12">
            Struggling with These Trading Challenges?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: "😫", text: "Losing Money on Trades?" },
              { emoji: "😵", text: "Can't Read Charts Properly?" },
              { emoji: "😪", text: "FOMO & Emotional Trading?" },
              { emoji: "😥", text: "Missing Profit Opportunities?" },
              { emoji: "🫤", text: "No Clear Trading Strategy?" },
              { emoji: "😰", text: "Afraid of Market Volatility?" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-xl font-montserrat text-white font-semibold">
                  {item.text}
                </h3>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <h3 className="text-3xl md:text-4xl font-bebas text-white mb-6">
              Many Problems. One Solution.
            </h3>
            <p className="text-xl text-gray-300 font-montserrat">
              Let me show you how to master crypto trading and achieve
              consistent profits.
            </p>
          </motion.div>
        </div>
      </div>

      {/* What is this Course Section */}
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              What is this Course?
            </h2>
            <p className="text-xl text-gray-300 font-montserrat leading-relaxed max-w-3xl mx-auto">
              This is a comprehensive crypto trading masterclass that will
              transform you from a beginner into a confident, profitable trader.
              Learn the exact strategies used by professional traders to
              consistently profit in the crypto markets.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bebas text-white mb-6">
                What Will You Master?
              </h3>
              <p className="text-lg text-gray-300 font-montserrat leading-relaxed mb-6">
                You will learn professional trading techniques, risk management,
                and market psychology. This is not theoretical content, but
                practical strategies you can implement immediately to start
                seeing results.
              </p>

              <div className="space-y-4">
                {[
                  "Professional technical analysis & chart reading",
                  "Proven trading strategies for all market conditions",
                  "Risk management & position sizing",
                  "DeFi protocols & yield farming strategies",
                  "Building a profitable crypto portfolio",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-gray-300 font-montserrat">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4 flex justify-center gap-2">
                    <FaBitcoin className="text-orange-400" />
                    <FaEthereum className="text-blue-400" />
                  </div>
                  <h4 className="text-2xl font-bebas text-white">
                    Crypto Mastery
                  </h4>
                  <p className="text-gray-400 font-montserrat">
                    Trade Like a Pro
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Never Struggle Again Section */}
      <div className="py-16 px-6 bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              Never Lose Money on Bad Trades Again!
            </h2>
            <p className="text-xl text-gray-300 font-montserrat leading-relaxed max-w-3xl mx-auto">
              I will teach you to read markets like a professional and manage
              risk properly. This isn't about get-rich-quick schemes - it's
              about building real trading skills and achieving consistent,
              long-term profits.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Course Curriculum */}
      <div ref={curriculumRef} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bebas text-white mb-6">
              Course Curriculum
            </h2>
            <p className="text-xl text-gray-300 font-montserrat max-w-3xl mx-auto">
              Here's a detailed breakdown of what exactly you will learn in each
              module.
            </p>
          </motion.div>

          <CourseModules courseId={CRYPTO_COURSE_ID} />

        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 px-6 bg-gradient-to-br from-gray-800/20 to-gray-900/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bebas text-white mb-6">
              Student Success Stories
            </h2>
            <p className="text-xl text-gray-300 font-montserrat max-w-3xl mx-auto">
              See what our students are saying about their trading
              transformation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <p className="text-gray-300 font-montserrat mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bebas">
                      {testimonial.initial}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-montserrat font-semibold">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-400 font-montserrat text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bebas text-white mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300 font-montserrat">
              Got questions? We've got answers.
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
              >
                <h3 className="text-xl font-montserrat text-white font-semibold mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-300 font-montserrat leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-20 px-6 bg-gradient-to-br from-orange-500/10 to-yellow-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bebas text-white mb-6">
              Ready to Master Crypto Trading?
            </h2>
            <p className="text-xl text-gray-300 font-montserrat mb-12 max-w-3xl mx-auto">
              Join thousands of successful students who have transformed their
              financial future through cryptocurrency trading. Your trading
              journey starts now.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-500 to-yellow-600 text-white px-12 py-6 rounded-full font-montserrat font-bold text-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Join the Masterclass - $197
              </motion.button>

              <div className="text-center">
                <div className="text-gray-400 font-montserrat text-sm mb-1">
                  30-Day Money-Back Guarantee
                </div>
                <div className="text-gray-400 font-montserrat text-sm">
                  Lifetime Access • Certificate Included
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
