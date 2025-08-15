"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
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
} from "react-icons/fa";
import CourseModules from "../components/CourseModules";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AIMasterclassPage() { 
  const [showTrailer, setShowTrailer] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null); 
  const statsRef = useRef<HTMLDivElement>(null);
  const curriculumRef = useRef<HTMLDivElement>(null);
  const AI_COURSE_ID = "30802aeb-ac7f-416e-88f2-6bd342491643";  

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
      name: "Sarah Johnson",
      role: "Digital Entrepreneur",
      content:
        "The AI Masterclass completely transformed my business strategy. Revenue increased 400% in just 3 months!",
      rating: 5,
      initial: "S",
    },
    {
      name: "Marcus Chen",
      role: "Tech Consultant",
      content:
        "This course is incredibly well-structured. The practical approach helped me implement AI solutions immediately.",
      rating: 5,
      initial: "M",
    },
    {
      name: "Emma Rodriguez",
      role: "Marketing Director",
      content:
        "Finally, a course that explains AI in simple terms. The business applications are game-changing!",
      rating: 5,
      initial: "E",
    },
    {
      name: "David Thompson",
      role: "Startup Founder",
      content:
        "The automation workflows alone saved me 20 hours per week. Best investment I've made!",
      rating: 5,
      initial: "D",
    },
    {
      name: "Lisa Wang",
      role: "Product Manager",
      content:
        "Comprehensive, practical, and immediately applicable. This course is pure gold!",
      rating: 5,
      initial: "L",
    },
    {
      name: "James Wilson",
      role: "Freelancer",
      content:
        "AI techniques boosted my productivity by 500%. Game-changing content that actually works.",
      rating: 5,
      initial: "J",
    },
  ];

  const faqs = [
    {
      question: "Will this course teach me everything about AI?",
      answer:
        "Yes, this comprehensive course covers AI fundamentals, practical tools, business implementation, and advanced strategies. You'll learn everything needed to master AI in your personal and professional life.",
    },
    {
      question: "Is this course for me?",
      answer:
        "Whether you're a business owner, employee, student, or entrepreneur, this course is designed for anyone wanting to leverage AI for productivity and growth. No technical background required.",
    },
    {
      question: "Will I have access to the video recordings?",
      answer:
        "Yes! You have lifetime access to everything in this course – including video lessons, worksheets, resources, and future updates.",
    },
    {
      question: "Will I get a certificate?",
      answer:
        "Yes! You will receive a digital 'Certificate of Completion' that you can proudly share with your network and add to your professional profile.",
    },
    {
      question: "How long will it take to complete?",
      answer:
        "The course contains 6+ hours of video content across 4 modules. You can complete it at your own pace, typically within 2-4 weeks with consistent study.",
    },
    {
      question: "Will it really change my productivity?",
      answer:
        "If you complete all the exercises and implement the strategies taught, you will see a significant transformation in your productivity and business results.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      {/* Hero Section */}
      <div ref={heroRef} className="relative pt-24 pb-16 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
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
                <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm font-montserrat font-semibold">
                  DIGITAL MASTERY
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bebas text-white mb-6 leading-tight">
                Master AI:
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  The Ultimate Guide
                </span>
              </h1>

              <p className="text-xl text-gray-300 font-montserrat leading-relaxed mb-8 max-w-lg">
                Transform your productivity and business with AI. Learn
                practical strategies, tools, and implementations that deliver
                real results. Start your AI transformation today.
              </p>

              {/* Course Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <FaClock className="text-blue-400" />
                  <span className="font-montserrat text-gray-300">
                    6+ Hours of content
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaGraduationCap className="text-blue-400" />
                  <span className="font-montserrat text-gray-300">
                    4 Modules
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCertificate className="text-blue-400" />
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
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Join Now - $97
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowTrailer(true)}
                  className="border border-white/20 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
                >
                  <FaPlay className="text-blue-400" />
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
                  <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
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
                        15,000+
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
                          4.9 (1,200+ Reviews)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 font-montserrat">
                        Completion Rate
                      </span>
                      <span className="text-white font-montserrat font-semibold">
                        94%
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
                15K+
              </div>
              <div className="text-gray-400 font-montserrat">
                Happy Learners
              </div>
            </div>
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                4.9+
              </div>
              <div className="text-gray-400 font-montserrat">Course Rating</div>
            </div>
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                6+
              </div>
              <div className="text-gray-400 font-montserrat">Hours Content</div>
            </div>
            <div className="stat-item text-center">
              <div className="text-4xl md:text-5xl font-bebas text-white mb-2">
                94%
              </div>
              <div className="text-gray-400 font-montserrat">
                Completion Rate
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problems Section */}
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bebas text-white mb-12">
            Struggling with These Challenges?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { emoji: "😫", text: "Overwhelmed by AI Tools?" },
              { emoji: "😵", text: "Can't Keep Up with Technology?" },
              { emoji: "😪", text: "Low Productivity at Work?" },
              { emoji: "😥", text: "Missing Business Opportunities?" },
              { emoji: "🫤", text: "Falling Behind Competitors?" },
              { emoji: "😰", text: "Afraid of Being Replaced?" },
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
              Let me show you how to master AI and transform your productivity
              forever.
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
              This is a groundbreaking AI mastery course that will transform the
              way you work and live. I will teach you practical, step-by-step
              techniques to leverage AI tools for exponential productivity and
              business growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bebas text-white mb-6">
                What Will You Learn?
              </h3>
              <p className="text-lg text-gray-300 font-montserrat leading-relaxed mb-6">
                You will learn how to harness the power of AI to achieve your
                true potential. This is not a theoretical course, but rather a
                hands-on approach to help you implement AI solutions
                immediately.
              </p>

              <div className="space-y-4">
                {[
                  "Master 20+ AI tools and platforms",
                  "Automate repetitive tasks and workflows",
                  "Create content at scale with AI",
                  "Implement AI in your business strategy",
                  "Future-proof your career and skills",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-300 font-montserrat">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🤖</div>
                  <h4 className="text-2xl font-bebas text-white">AI Mastery</h4>
                  <p className="text-gray-400 font-montserrat">
                    Transform Your Future
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Never Struggle Again Section */}
      <div className="py-16 px-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              Never Struggle with Technology Again!
            </h2>
            <p className="text-xl text-gray-300 font-montserrat leading-relaxed max-w-3xl mx-auto">
              I will teach you to master AI tools and truly maximize your
              productivity without the overwhelm. This isn't about replacing
              humans - it's about augmenting your capabilities and achieving
              more than ever before.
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

         <CourseModules courseId={AI_COURSE_ID} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300">
              Join Now - Start Learning Today
            </button>
          </motion.div>
        </div>
      </div>

      {/* What You Get Section */}
      <div className="py-16 px-6 bg-gradient-to-br from-gray-800/20 to-gray-900/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              What You Will Get:
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: "🎯",
                title: "Lifetime Access to Course",
                desc: "Learn at your own pace, forever",
              },
              {
                icon: "📱",
                title: "Learn Anytime, Anywhere",
                desc: "Mobile-friendly platform",
              },
              {
                icon: "💰",
                title: "Best Pricing Guarantee",
                desc: "Unbeatable value for money",
              },
              {
                icon: "📧",
                title: "24/7 Email Support",
                desc: "Get help whenever you need it",
              },
              {
                icon: "📜",
                title: "Certificate of Completion",
                desc: "Showcase your new skills",
              },
              {
                icon: "🔄",
                title: "Free Updates",
                desc: "Stay current with latest AI trends",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-6 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-white/10 rounded-2xl"
              >
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <h3 className="text-lg font-montserrat font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 font-montserrat">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bebas text-white mb-6">
              Reviews of the Course
            </h2>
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
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bebas text-lg">
                      {testimonial.initial}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-montserrat font-semibold">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 font-montserrat text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <div className="flex text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-sm" />
                  ))}
                </div>

                <p className="text-gray-300 font-montserrat leading-relaxed">
                  "{testimonial.content}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Instructor Section */}
      <div className="py-16 px-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              Meet Your Instructor
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <div className="w-48 h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
              <h3 className="text-2xl font-bebas text-white mb-2">
                AI Expert & Educator
              </h3>
              <p className="text-gray-400 font-montserrat">
                Leading AI Implementation Specialist
              </p>
            </div>

            <div>
              <p className="text-lg text-gray-300 font-montserrat leading-relaxed mb-6">
                With over 8 years of experience in AI and technology, I've
                helped thousands of professionals and businesses successfully
                implement AI solutions. My expertise spans across machine
                learning, automation, and practical AI applications for
                real-world problems.
              </p>

              <p className="text-lg text-gray-300 font-montserrat leading-relaxed">
                I believe in making AI accessible to everyone, regardless of
                technical background. Through this course, I'll share the exact
                strategies and tools I use to help businesses achieve 10x
                productivity gains with AI.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Section */}
      <div className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bebas text-white mb-6">
              Become an AI Master
            </h2>
            <p className="text-xl text-gray-300 font-montserrat mb-12">
              Students who complete the course curriculum are awarded with a
              signed certificate
            </p>

            <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-white/10 rounded-3xl p-8 max-w-md mx-auto">
              <div className="text-center">
                <FaCertificate className="text-6xl text-blue-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bebas text-white mb-4">
                  Certificate of Completion
                </h3>
                <p className="text-gray-400 font-montserrat mb-4">
                  Proudly awarded to:
                </p>
                <h4 className="text-xl font-bebas text-white mb-2">
                  Your Name Here
                </h4>
                <p className="text-gray-400 font-montserrat text-sm mb-4">
                  for completing AI Masterclass Course
                </p>
                <div className="text-blue-400 font-montserrat text-sm">
                  This is a demo
                </div>
              </div>
            </div>
          </motion.div>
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
                <h3 className="text-xl font-montserrat font-semibold text-white mb-4">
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

      {/* Final CTA */}
      <div className="py-20 px-6 bg-gradient-to-br from-blue-500/20 to-purple-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bebas text-white mb-6">
              Master AI: The Ultimate Guide
            </h2>
            <p className="text-xl text-gray-300 font-montserrat mb-8 max-w-3xl mx-auto">
              Transform your productivity and business with AI. Learn practical
              strategies, tools, and implementations that deliver real results!
            </p>

            <div className="flex flex-wrap gap-6 justify-center mb-8">
              <div className="flex items-center gap-2">
                <FaClock className="text-blue-400" />
                <span className="font-montserrat text-gray-300">
                  6+ Hours of content
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FaGraduationCap className="text-blue-400" />
                <span className="font-montserrat text-gray-300">4 Modules</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCertificate className="text-blue-400" />
                <span className="font-montserrat text-gray-300">
                  Certificate Included
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-12 py-6 rounded-full font-montserrat font-bold text-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Join Now - Transform Your Future
            </motion.button>

            <p className="text-gray-400 font-montserrat mt-6">
              support@labs.education
            </p>
          </motion.div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowTrailer(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-gray-900 rounded-3xl p-8 max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bebas text-white">Course Trailer</h3>
              <button
                onClick={() => setShowTrailer(false)}
                className="text-white hover:text-gray-300 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <FaPlay className="text-6xl text-white mb-4 mx-auto" />
                <p className="text-white font-montserrat">
                  Trailer Video Placeholder
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
