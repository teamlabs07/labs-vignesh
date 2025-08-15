"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAuth } from "../../lib/auth-context";
import { useRouter } from "next/navigation";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaCheckCircle,
  FaCrown,
  FaTrophy,
  FaFire,
  FaStar,
  FaChevronRight,
  FaEdit,
  FaGraduationCap,
  FaCertificate,
  FaDownload,
  FaEye,
  FaHeart,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

interface ProfileStats {
  coursesCompleted: number;
  totalWatchTime: string;
  achievementScore: number;
  joinDate: string;
  lastActive: string;
  favoriteTopics: string[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlockedDate?: string;
}

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Profile stats (mock data)
  const [profileStats] = useState<ProfileStats>({
    coursesCompleted: 7,
    totalWatchTime: "48h 32m",
    achievementScore: 2840,
    joinDate: "March 2025",
    lastActive: "2 hours ago",
    favoriteTopics: [
      "AI & Machine Learning",
      "YouTube Marketing",
      "Cryptocurrency",
    ],
  });

  // Achievements system
  const [achievements] = useState<Achievement[]>([
    {
      id: "first-course",
      title: "First Steps",
      description: "Completed your first course",
      icon: <FaGraduationCap />,
      unlocked: true,
      rarity: "common",
      unlockedDate: "March 15, 2025",
    },
    {
      id: "speed-learner",
      title: "Speed Learner",
      description: "Completed 3 courses in one week",
      icon: <FaFire />,
      unlocked: true,
      rarity: "rare",
      unlockedDate: "April 2, 2025",
    },
    {
      id: "perfectionist",
      title: "The Perfectionist",
      description: "Achieved 100% in 5 courses",
      icon: <FaStar />,
      unlocked: true,
      rarity: "epic",
      unlockedDate: "April 20, 2025",
    },
    {
      id: "legend",
      title: "Labs Legend",
      description: "Reached 2000+ achievement points",
      icon: <FaCrown />,
      unlocked: true,
      rarity: "legendary",
      unlockedDate: "May 1, 2025",
    },
    {
      id: "master-learner",
      title: "Master Learner",
      description: "Complete 10 courses with perfect scores",
      icon: <FaTrophy />,
      unlocked: false,
      rarity: "legendary",
    },
  ]);

  // Parallax effects
  const heroY = useTransform(scrollY, [0, 500], [0, -150]);
  const statsY = useTransform(scrollY, [200, 700], [50, -50]);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push("/auth");
      return;
    }

    // GSAP Animations
    const ctx = gsap.context(() => {
      // Hero section animation
      gsap.fromTo(
        ".profile-hero-content",
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      // Floating elements
      gsap.to(".floating-element", {
        y: -20,
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "power2.inOut",
        stagger: 0.5,
      });

      // Stats cards animation
      gsap.fromTo(
        ".stats-card",
        { opacity: 0, y: 50, rotateX: -15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".stats-container",
            start: "top 80%",
          },
        }
      );

      // Achievement cards
      gsap.fromTo(
        ".achievement-card",
        { opacity: 0, scale: 0.5, rotation: -5 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".achievements-section",
            start: "top 85%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "from-gray-400 to-gray-600";
      case "rare":
        return "from-blue-400 to-blue-600";
      case "epic":
        return "from-purple-400 to-purple-600";
      case "legendary":
        return "from-yellow-400 to-orange-600";
      default:
        return "from-gray-400 to-gray-600";
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#111111] overflow-hidden"
    >
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Gradient mesh */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-gradient-to-r from-green-500/10 to-yellow-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="floating-element absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <motion.div
        ref={heroRef}
        style={{ y: heroY }}
        className="relative z-10 pt-32 pb-20 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <div className="profile-hero-content text-center">
            {/* Profile Avatar */}
            <div className="relative inline-block mb-8">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-4xl text-white font-bebas shadow-2xl"
              >
                {user.user_metadata?.full_name?.charAt(0).toUpperCase() ||
                  user.email?.charAt(0).toUpperCase() ||
                  "U"}
              </motion.div>

              {/* Status indicator */}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-[#111111] flex items-center justify-center">
                <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse"></div>
              </div>

              {/* Crown for high achievers */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-4 left-1/2 transform -translate-x-1/2"
              >
                <FaCrown className="text-yellow-400 text-2xl" />
              </motion.div>
            </div>

            {/* User Info */}
            <motion.h1
              className="text-5xl md:text-7xl font-bebas bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {user.user_metadata?.full_name || "Labs Learner"}
            </motion.h1>

            <motion.div
              className="flex items-center justify-center space-x-6 text-white/70 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center">
                <FaEnvelope className="mr-2" />
                <span className="font-montserrat">{user.email}</span>
              </div>
              <div className="flex items-center">
                <FaCalendarAlt className="mr-2" />
                <span className="font-montserrat">
                  Joined {profileStats.joinDate}
                </span>
              </div>
              <div className="flex items-center">
                <FaCheckCircle className="mr-2" />
                <span className="font-montserrat">Verified</span>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              className="flex items-center justify-center space-x-8 mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="text-center">
                <div className="text-3xl font-bebas text-purple-400">
                  {profileStats.coursesCompleted}
                </div>
                <div className="text-sm text-white/60 font-montserrat">
                  Courses
                </div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-3xl font-bebas text-pink-400">
                  {profileStats.totalWatchTime}
                </div>
                <div className="text-sm text-white/60 font-montserrat">
                  Watch Time
                </div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div className="text-center">
                <div className="text-3xl font-bebas text-blue-400">
                  {profileStats.achievementScore}
                </div>
                <div className="text-sm text-white/60 font-montserrat">
                  Points
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards Section */}
      <motion.div
        ref={statsRef}
        style={{ y: statsY }}
        className="relative z-10 px-4 pb-20"
      >
        <div className="max-w-6xl mx-auto stats-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Learning Progress */}
            <div className="stats-card bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bebas text-white">
                  Learning Progress
                </h3>
                <FaGraduationCap className="text-purple-400 text-2xl" />
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-white/70 mb-2">
                    <span>YouTube Mastery</span>
                    <span>100%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full w-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-white/70 mb-2">
                    <span>AI Masterclass</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-400 h-2 rounded-full w-3/4"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-white/70 mb-2">
                    <span>Crypto Trading</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-yellow-400 h-2 rounded-full w-2/5"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Overview */}
            <div className="stats-card bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bebas text-white">Activity</h3>
                <FaFire className="text-blue-400 text-2xl" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/70 font-montserrat">
                    Last Active
                  </span>
                  <span className="text-white font-montserrat">
                    {profileStats.lastActive}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 font-montserrat">
                    Current Streak
                  </span>
                  <span className="text-orange-400 font-montserrat">
                    12 days
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 font-montserrat">
                    Avg. Session
                  </span>
                  <span className="text-white font-montserrat">2h 15m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 font-montserrat">
                    Weekly Goal
                  </span>
                  <span className="text-green-400 font-montserrat">
                    85% Complete
                  </span>
                </div>
              </div>
            </div>

            {/* Certificates */}
            <div className="stats-card bg-gradient-to-br from-green-500/20 to-yellow-500/20 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bebas text-white">Certificates</h3>
                <FaCertificate className="text-green-400 text-2xl" />
              </div>
              <div className="space-y-3">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-xl cursor-pointer"
                >
                  <div>
                    <div className="text-white font-montserrat text-sm">
                      YouTube Mastery
                    </div>
                    <div className="text-white/60 text-xs">
                      Completed March 2025
                    </div>
                  </div>
                  <FaDownload className="text-green-400 hover:text-green-300 transition-colors" />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-xl cursor-pointer"
                >
                  <div>
                    <div className="text-white font-montserrat text-sm">
                      ChatGPT Expert
                    </div>
                    <div className="text-white/60 text-xs">
                      Completed April 2025
                    </div>
                  </div>
                  <FaDownload className="text-green-400 hover:text-green-300 transition-colors" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements Section */}
      <div className="relative z-10 px-4 pb-20 achievements-section">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-6xl font-bebas text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            ACHIEVEMENTS
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                className={`achievement-card relative overflow-hidden rounded-2xl p-6 ${
                  achievement.unlocked
                    ? `bg-gradient-to-br ${getRarityColor(achievement.rarity)}`
                    : "bg-gray-800/50"
                } backdrop-blur-xl border border-white/10`}
                whileHover={{
                  scale: 1.05,
                  rotate: achievement.unlocked ? 2 : 0,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Rarity glow effect */}
                {achievement.unlocked && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${getRarityColor(
                      achievement.rarity
                    )} opacity-20 blur-xl`}
                  ></div>
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`text-3xl ${
                        achievement.unlocked ? "text-white" : "text-gray-500"
                      }`}
                    >
                      {achievement.icon}
                    </div>
                    {achievement.unlocked && (
                      <div className="text-xs font-montserrat bg-white/20 px-2 py-1 rounded-full text-white">
                        {achievement.rarity.toUpperCase()}
                      </div>
                    )}
                  </div>

                  <h3
                    className={`text-xl font-bebas mb-2 ${
                      achievement.unlocked ? "text-white" : "text-gray-400"
                    }`}
                  >
                    {achievement.title}
                  </h3>

                  <p
                    className={`text-sm font-montserrat mb-3 ${
                      achievement.unlocked ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {achievement.description}
                  </p>

                  {achievement.unlocked && achievement.unlockedDate && (
                    <div className="text-xs text-white/60 font-montserrat">
                      Unlocked {achievement.unlockedDate}
                    </div>
                  )}

                  {!achievement.unlocked && (
                    <div className="text-xs text-gray-500 font-montserrat">
                      🔒 Locked
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Button */}
      {/* <motion.div
        className="fixed bottom-8 right-8 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-300">
          <FaEdit className="text-xl" />
        </button>
      </motion.div> */}
    </div>
  );
}
