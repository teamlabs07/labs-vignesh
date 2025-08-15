"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaBookOpen,
  FaDownload,
  FaStar,
  FaQuoteLeft,
  FaEye,
  FaHeart,
  FaShare,
  FaClock,
  FaUsers,
  FaAward,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
} from "react-icons/fa";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function EbookPage() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("overview");
  const heroRef = useRef<HTMLDivElement>(null);
  const chaptersRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating book animation
      gsap.to(".floating-book", {
        y: -20,
        rotation: 2,
        duration: 3,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Chapter cards animation
      gsap.fromTo(
        ".chapter-card",
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: chaptersRef.current,
            start: "top 80%",
          },
        }
      );

      // Feature cards animation
      gsap.fromTo(
        ".feature-card",
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.3,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const chapters = [
    {
      number: "01",
      title: "The Digital Revolution",
      subtitle: "Understanding the New Economy",
      pages: 24,
      readTime: "15 min",
      preview:
        "Discover how digital transformation is reshaping industries and creating unprecedented opportunities for entrepreneurs and innovators.",
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "02",
      title: "Building Your Online Empire",
      subtitle: "From Idea to Execution",
      pages: 32,
      readTime: "20 min",
      preview:
        "Learn the step-by-step process of turning your ideas into profitable online businesses that scale globally.",
      color: "from-blue-500 to-purple-500",
    },
    {
      number: "03",
      title: "The Psychology of Success",
      subtitle: "Mindset Mastery",
      pages: 28,
      readTime: "18 min",
      preview:
        "Unlock the mental frameworks and psychological principles that separate successful entrepreneurs from the rest.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      number: "04",
      title: "Digital Marketing Mastery",
      subtitle: "Attract & Convert",
      pages: 36,
      readTime: "25 min",
      preview:
        "Master the art and science of digital marketing to build an audience that converts into loyal customers.",
      color: "from-orange-500 to-red-500",
    },
    {
      number: "05",
      title: "Scaling & Automation",
      subtitle: "Systems for Growth",
      pages: 30,
      readTime: "22 min",
      preview:
        "Build systems and processes that allow your business to grow without being dependent on your constant attention.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      number: "06",
      title: "The Future of Business",
      subtitle: "Staying Ahead",
      pages: 26,
      readTime: "16 min",
      preview:
        "Prepare for what's coming next and position yourself to capitalize on emerging trends and technologies.",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Tech Entrepreneur",
      content:
        "This ebook completely changed my perspective on business. The insights are pure gold!",
      avatar: "S",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Digital Marketer",
      content:
        "Finally, a resource that combines theory with practical, actionable strategies.",
      avatar: "M",
      rating: 5,
    },
    {
      name: "Emily Watson",
      role: "Startup Founder",
      content:
        "The chapter on psychology alone is worth the entire price. Incredible value!",
      avatar: "E",
      rating: 5,
    },
  ];

  const features = [
    {
      icon: FaBookOpen,
      title: "180+ Pages",
      description: "Comprehensive guide with actionable insights",
      color: "text-purple-400",
    },
    {
      icon: FaDownload,
      title: "Multiple Formats",
      description: "PDF, ePub, and mobile-optimized versions",
      color: "text-blue-400",
    },
    {
      icon: FaAward,
      title: "Bonus Resources",
      description: "Templates, worksheets, and checklists included",
      color: "text-emerald-400",
    },
    {
      icon: FaUsers,
      title: "Community Access",
      description: "Join 5,000+ readers in our exclusive group",
      color: "text-orange-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation Tabs */}
      <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-full p-1">
          <div className="flex space-x-1">
            {["overview", "chapters", "reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-6 py-2 rounded-full font-montserrat text-sm transition-all duration-300 ${
                  selectedTab === tab
                    ? "bg-white text-black"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <div
              ref={heroRef}
              className="relative min-h-screen flex items-center justify-center px-6 pt-44"
            >
              <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Content */}
                <div className="space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="inline-block bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full px-6 py-2 mb-6">
                      <span className="text-purple-300 font-montserrat text-sm font-semibold">
                        ✨ BESTSELLING EBOOK
                      </span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bebas leading-tight">
                      Digital
                      <br />
                      <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-emerald-400 bg-clip-text text-transparent">
                        Mastery
                      </span>
                      <br />
                      Blueprint
                    </h1>

                    <p className="text-xl text-gray-300 font-montserrat leading-relaxed max-w-lg">
                      The ultimate guide to building a thriving digital
                      business. 180+ pages of strategies, insights, and
                      actionable frameworks from industry leaders.
                    </p>
                  </motion.div>

                  {/* Stats */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-wrap gap-8"
                  >
                    <div className="flex items-center gap-2">
                      <FaEye className="text-purple-400" />
                      <span className="font-montserrat text-gray-300">
                        12,000+ Readers
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaStar className="text-yellow-400" />
                      <span className="font-montserrat text-gray-300">
                        4.9/5 Rating
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaDownload className="text-emerald-400" />
                      <span className="font-montserrat text-gray-300">
                        Instant Download
                      </span>
                    </div>
                  </motion.div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 20px 40px rgba(147, 51, 234, 0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg relative overflow-hidden group"
                    >
                      <span className="relative z-10">
                        Get Instant Access - $47
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsBookOpen(true)}
                      className="border border-white/20 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
                    >
                      <FaPlay className="text-purple-400" />
                      Preview Pages
                    </motion.button>
                  </motion.div>
                </div>

                {/* Right Content - 3D Book */}
                <div className="relative">
                  <motion.div
                    className="floating-book relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                  >
                    {/* 3D Book Effect */}
                    <div className="relative perspective-1000">
                      <div
                        className="book-3d cursor-pointer transition-transform duration-500 hover:rotate-y-12"
                        onClick={() => setIsBookOpen(true)}
                      >
                        {/* Book Cover */}
                        <div className="relative w-80 h-96 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-r-xl shadow-2xl border-l-8 border-purple-400">
                          {/* Cover Design */}
                          <div className="absolute inset-0 p-8 flex flex-col justify-between">
                            <div>
                              <div className="text-white/80 font-montserrat text-sm mb-2">
                                BESTSELLER
                              </div>
                              <h3 className="text-white font-bebas text-4xl leading-tight mb-4">
                                DIGITAL
                                <br />
                                MASTERY
                                <br />
                                BLUEPRINT
                              </h3>
                            </div>

                            <div>
                              <div className="text-white/60 font-montserrat text-sm mb-2">
                                The Complete Guide to Building
                                <br />
                                Your Digital Empire
                              </div>
                              <div className="text-white font-montserrat font-semibold">
                                180+ Pages
                              </div>
                            </div>
                          </div>

                          {/* Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full animate-shine"></div>
                        </div>

                        {/* Book Spine */}
                        <div className="absolute top-0 left-0 w-2 h-96 bg-gradient-to-b from-purple-500 to-indigo-600 transform origin-left rotate-y-90"></div>
                      </div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                      animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <FaStar className="text-white text-xl" />
                    </motion.div>

                    <motion.div
                      animate={{ y: [10, -10, 10], rotate: [0, -3, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute -bottom-2 -left-6 w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <FaHeart className="text-white" />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div ref={featuresRef} className="py-20 px-6">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <h2 className="text-5xl font-bebas text-white mb-6">
                    What's Inside
                  </h2>
                  <p className="text-xl text-gray-300 font-montserrat max-w-3xl mx-auto">
                    Everything you need to build and scale your digital empire
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="feature-card group"
                      whileHover={{ y: -10, scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 h-full hover:bg-white/10 transition-all duration-300">
                        <feature.icon
                          className={`text-3xl ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                        />
                        <h3 className="text-xl font-bebas text-white mb-3">
                          {feature.title}
                        </h3>
                        <p className="text-gray-400 font-montserrat">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="py-20 px-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-5xl font-bebas text-white mb-6">
                    Loved by Entrepreneurs
                  </h2>
                  <p className="text-xl text-gray-300 font-montserrat mb-12">
                    Join thousands who've transformed their businesses
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
                    >
                      <div className="flex items-center gap-2 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <FaStar key={i} className="text-yellow-400 text-sm" />
                        ))}
                      </div>
                      <FaQuoteLeft className="text-purple-400 text-2xl mb-4" />
                      <p className="text-gray-300 font-montserrat mb-6 leading-relaxed">
                        "{testimonial.content}"
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bebas">
                            {testimonial.avatar}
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

            {/* Final CTA */}
            <div className="py-20 px-6">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-6xl font-bebas text-white mb-6">
                    Start Your Digital Journey
                  </h2>
                  <p className="text-xl text-gray-300 font-montserrat mb-12 max-w-3xl mx-auto">
                    Transform your ideas into a thriving digital business.
                    Download instantly and start reading in under 60 seconds.
                  </p>

                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 25px 50px rgba(147, 51, 234, 0.4)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-6 rounded-full font-montserrat font-bold text-xl relative overflow-hidden group"
                  >
                    <span className="relative z-10">Download Now - $47</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.button>

                  <div className="mt-6 text-gray-400 font-montserrat text-sm">
                    30-day money-back guarantee • Instant download • All formats
                    included
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {selectedTab === "chapters" && (
          <motion.div
            key="chapters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pt-24"
          >
            {/* Chapters Section */}
            <div ref={chaptersRef} className="py-20 px-6">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-16"
                >
                  <h2 className="text-6xl font-bebas text-white mb-6">
                    Table of Contents
                  </h2>
                  <p className="text-xl text-gray-300 font-montserrat max-w-3xl mx-auto">
                    Explore each chapter and discover the roadmap to digital
                    success
                  </p>
                </motion.div>

                <div className="grid gap-8">
                  {chapters.map((chapter, index) => (
                    <motion.div
                      key={index}
                      className="chapter-card group cursor-pointer"
                      onClick={() => setCurrentChapter(index)}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300">
                        <div className="grid md:grid-cols-4 gap-6 p-8">
                          {/* Chapter Number */}
                          <div className="flex items-center justify-center">
                            <div
                              className={`w-24 h-24 bg-gradient-to-br ${chapter.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                            >
                              <span className="text-white font-bebas text-2xl">
                                {chapter.number}
                              </span>
                            </div>
                          </div>

                          {/* Chapter Content */}
                          <div className="md:col-span-2 space-y-4">
                            <div>
                              <h3 className="text-2xl font-bebas text-white mb-2">
                                {chapter.title}
                              </h3>
                              <p className="text-purple-300 font-montserrat font-semibold">
                                {chapter.subtitle}
                              </p>
                            </div>
                            <p className="text-gray-400 font-montserrat leading-relaxed">
                              {chapter.preview}
                            </p>
                          </div>

                          {/* Chapter Meta */}
                          <div className="flex flex-col justify-center space-y-4">
                            <div className="flex items-center gap-2">
                              <FaBookOpen className="text-purple-400" />
                              <span className="text-gray-300 font-montserrat">
                                {chapter.pages} pages
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <FaClock className="text-emerald-400" />
                              <span className="text-gray-300 font-montserrat">
                                {chapter.readTime} read
                              </span>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full font-montserrat text-sm transition-all duration-300"
                            >
                              Preview Chapter
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {selectedTab === "reviews" && (
          <motion.div
            key="reviews"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pt-24"
          >
            {/* Reviews Section */}
            <div className="py-20 px-6">
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-16"
                >
                  <h2 className="text-6xl font-bebas text-white mb-6">
                    Reader Reviews
                  </h2>
                  <p className="text-xl text-gray-300 font-montserrat max-w-3xl mx-auto">
                    See what our community of digital entrepreneurs are saying
                  </p>

                  <div className="flex items-center justify-center gap-4 mt-8">
                    <div className="flex text-yellow-400 text-2xl">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <span className="text-white font-montserrat font-bold text-xl">
                      4.9/5
                    </span>
                    <span className="text-gray-400 font-montserrat">
                      (1,247 reviews)
                    </span>
                  </div>
                </motion.div>

                {/* Extended Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    {
                      name: "Alex Johnson",
                      role: "Tech Startup Founder",
                      content:
                        "This ebook is a masterpiece! The strategies in chapter 3 alone helped me increase my conversion rate by 300%. Worth every penny.",
                      rating: 5,
                      avatar: "A",
                    },
                    {
                      name: "Maria Gonzalez",
                      role: "E-commerce Owner",
                      content:
                        "Finally, someone who explains digital marketing in a way that actually makes sense. Implemented the frameworks immediately.",
                      rating: 5,
                      avatar: "M",
                    },
                    {
                      name: "David Kim",
                      role: "Freelancer",
                      content:
                        "Went from struggling freelancer to 6-figure agency owner using the scaling strategies from chapter 5. Life-changing!",
                      rating: 5,
                      avatar: "D",
                    },
                    {
                      name: "Sophie Miller",
                      role: "Content Creator",
                      content:
                        "The psychology chapter is incredible. Understanding the mindset piece was the missing link in my business journey.",
                      rating: 5,
                      avatar: "S",
                    },
                    {
                      name: "James Wilson",
                      role: "Business Coach",
                      content:
                        "I recommend this to all my clients. The frameworks are practical and the results speak for themselves.",
                      rating: 5,
                      avatar: "J",
                    },
                    {
                      name: "Rachel Adams",
                      role: "Digital Nomad",
                      content:
                        "Built my entire location-independent business using the principles from this book. Couldn't be happier!",
                      rating: 5,
                      avatar: "R",
                    },
                  ].map((testimonial, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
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
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bebas">
                            {testimonial.avatar}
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Book Preview Modal */}
      <AnimatePresence>
        {isBookOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setIsBookOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bebas text-white">Book Preview</h3>
                <button
                  onClick={() => setIsBookOpen(false)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-[3/4] bg-gradient-to-br from-purple-600 to-indigo-800 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-white/80 font-montserrat text-sm mb-4">
                      PREVIEW PAGE
                    </div>
                    <h4 className="text-white font-bebas text-2xl mb-4">
                      Chapter 1: The Digital Revolution
                    </h4>
                    <p className="text-white/90 font-montserrat text-sm leading-relaxed">
                      "The digital economy has fundamentally changed how we do
                      business. Traditional models are becoming obsolete, and
                      those who adapt quickly will capture the majority of value
                      creation in the coming decade..."
                    </p>
                  </div>
                  <div className="text-white/60 font-montserrat text-xs">
                    Page 12 of 180
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xl font-bebas text-white">
                    What You'll Get:
                  </h4>
                  <ul className="space-y-3 text-gray-300 font-montserrat">
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      Instant PDF download
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      Mobile-optimized ePub format
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      Bonus templates & worksheets
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      Community access
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      Lifetime updates
                    </li>
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4 rounded-full font-montserrat font-bold text-lg mt-6"
                  >
                    Get Full Access - $47
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .book-3d {
          transform-style: preserve-3d;
        }
        .rotate-y-12 {
          transform: rotateY(12deg);
        }
        .rotate-y-90 {
          transform: rotateY(90deg);
        }
        @keyframes shine {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(300%) skewX(-12deg);
          }
        }
        .animate-shine {
          animation: shine 3s infinite;
        }
      `}</style>
    </div>
  );
}
