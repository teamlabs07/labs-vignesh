"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CertificateDownloadButton from "../components/CertificateDownloadButton";
import { gsap } from "gsap";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaExpand,
  FaCog,
  FaBookmark,
  FaRegBookmark,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaPlayCircle,
  FaFileDownload,
  FaStar,
  FaUsers,
  FaHeart,
  FaRegHeart,
  FaShare,
  FaRegCircle,
} from "react-icons/fa";
import { useCourseModules } from "@/hooks/useCourseModule";
import { supabase } from "@/lib/supabase";

// Types
interface Lesson {
  title: string;
  duration: string;
  completed: boolean;
  current: boolean;
}

interface Section {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  lessons: Lesson[];
}

interface Course {
  title: string;
  instructor: string;
  rating: number;
  students: number;
  progress: number;
  currentSection: string;
  currentLesson: string;
}

export default function WatchPage() {
  // State Management
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [courseCompleted, setCourseCompleted] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedTab, setSelectedTab] = useState("overview");
  const [showSidebar, setShowSidebar] = useState(true);
  const [expandedSections, setExpandedSections] = useState<number[]>([1]);
  const [showAutoAdvance, setShowAutoAdvance] = useState(false);
  const [autoAdvanceCountdown, setAutoAdvanceCountdown] = useState(0);
  const [confettiElements, setConfettiElements] = useState<any[]>([]);
  const [emailSent, setEmailSent] = useState(false);
  const AI_COURSE_ID = "30802aeb-ac7f-416e-88f2-6bd342491643";

  const videoRef = useRef<HTMLDivElement>(null);
  const videoElementRef = useRef<HTMLVideoElement>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    new Set()
  );
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  const { modules } = useCourseModules(AI_COURSE_ID);

  const sections = modules;

  const getNextLesson = () => {
    if (!sections || sections.length === 0) return null;

    const currentSection = sections[currentSectionIndex];
    if (!currentSection || !currentSection.lessons) return null;

    // Check if there's a next lesson in the current section
    if (currentLessonIndex < currentSection.lessons.length - 1) {
      return {
        sectionIndex: currentSectionIndex,
        lessonIndex: currentLessonIndex + 1,
        lesson: currentSection.lessons[currentLessonIndex + 1],
      };
    }

    // Check if there's a next section
    if (currentSectionIndex < sections.length - 1) {
      const nextSection = sections[currentSectionIndex + 1];
      if (
        nextSection &&
        nextSection.lessons &&
        nextSection.lessons.length > 0
      ) {
        return {
          sectionIndex: currentSectionIndex + 1,
          lessonIndex: 0,
          lesson: nextSection.lessons[0],
        };
      }
    }

    return null; // No more lessons
  };

  const getCurrentLesson = () => {
    if (
      sections &&
      sections.length > 0 &&
      sections[currentSectionIndex] &&
      sections[currentSectionIndex].lessons &&
      sections[currentSectionIndex].lessons[currentLessonIndex]
    ) {
      return sections[currentSectionIndex].lessons[currentLessonIndex];
    }
    return null;
  };

  const currentLessonData = getCurrentLesson();

  const course: Course = {
    title: "Master AI: The Ultimate Guide",
    instructor: "Jayasim Jayakumar",
    rating: 4.9,
    students: 15420,
    progress: 35,
    currentSection: "AI Tools & Ecosystem",
    currentLesson: "Understanding AI Landscape",
  };

  const isSectionComplete = (section: any) => {
    if (!section.lessons || section.lessons.length === 0) return false;

    // Check if all lessons in the section are completed
    return section.lessons.every((lesson: any) =>
      completedLessons.has(lesson.id)
    );
  };

  const isCourseComplete = () => {
    if (!sections || sections.length === 0) return false;

    const totalLessons = sections.reduce(
      (total, section) => total + (section.lessons?.length || 0),
      0
    );

    return totalLessons > 0 && completedLessons.size === totalLessons;
  };

  const loadUserProfile = async () => {
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;

    if (userId) {
      const { data: profile } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("id", userId)
        .single();

      setUserProfile(profile);
    }
  };

  const calculateCourseProgress = () => {
    if (!sections || sections.length === 0) return 0;

    const totalLessons = sections.reduce(
      (total, section) => total + (section.lessons?.length || 0),
      0
    );

    if (totalLessons === 0) return 0;

    const completedCount = completedLessons.size;
    return Math.round((completedCount / totalLessons) * 100);
  };

  const courseProgress = calculateCourseProgress();

  useEffect(() => {
    const loadCompletedLessons = async () => {
      const user = await supabase.auth.getUser();
      const userId = user.data.user?.id;

      if (userId) {
        const { data: progress } = await supabase
          .from("user_video_progress")
          .select("video_id")
          .eq("user_id", userId)
          .eq("is_completed", true);

        if (progress) {
          const completedIds = new Set(progress.map((p) => p.video_id));
          setCompletedLessons(completedIds);

          // Check if course is already complete - only after sections are loaded
          if (sections && sections.length > 0) {
            const totalLessons = sections.reduce(
              (total, section) => total + (section.lessons?.length || 0),
              0
            );

            if (totalLessons > 0 && completedIds.size === totalLessons) {
              setCourseCompleted(true);
            }
          }
        }
      }
    };

    loadCompletedLessons();
    loadUserProfile();
  }, [sections]);

  useEffect(() => {
    if (sections && sections.length > 0 && completedLessons.size > 0) {
      const totalLessons = sections.reduce(
        (total, section) => total + (section.lessons?.length || 0),
        0
      );

      if (totalLessons > 0 && completedLessons.size === totalLessons) {
        setCourseCompleted(true);
      }
    }
  }, [sections, completedLessons]);

  // Generate confetti elements on client side to avoid hydration mismatch
  useEffect(() => {
    const elements = [...Array(20)].map((_, i) => ({
      id: i,
      initialX: Math.random() * 400,
      initialScale: Math.random() * 0.5 + 0.5,
      animateX: Math.random() * 400,
      animateRotate: Math.random() * 360,
      delay: Math.random() * 2,
      repeatDelay: Math.random() * 3,
    }));
    setConfettiElements(elements);
  }, []);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const [progressPercent, setProgressPercent] = useState<any>(
    (currentTime / duration) * 100
  );

  const parseDuration = (durationString: string): number => {
    if (!durationString) return 0;

    const parts = durationString.split(":");
    let seconds = 0;

    if (parts.length === 1) {
      // If it's just a number, treat it as minutes
      seconds = parseInt(parts[0]) * 60;
    } else if (parts.length === 2) {
      // mm:ss format
      seconds = parseInt(parts[0]) * 60 + parseInt(parts[1]);
    } else if (parts.length === 3) {
      // hh:mm:ss format
      seconds =
        parseInt(parts[0]) * 3600 +
        parseInt(parts[1]) * 60 +
        parseInt(parts[2]);
    }

    return seconds;
  };

  const formatDuration = (totalSeconds: number): string => {
    if (totalSeconds === 0) return "0 min";

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes} min`;
    }
  };

  const handleTimeUpdate = async () => {
    const video = videoElementRef.current;
    if (!video) return;

    // Update UI state
    setCurrentTime(video.currentTime);
    setProgressPercent((video.currentTime / video.duration) * 100);

    // Save progress to database
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;
    if (!userId || !currentLessonData?.id) return;

    const watchedDuration = Math.floor(video.currentTime);
    const isCompleted = video.duration - video.currentTime < 5; // Mark complete if less than 5 seconds remaining

    await supabase.from("user_video_progress").upsert({
      user_id: userId,
      video_id: currentLessonData?.id,
      watched_duration: watchedDuration,
      is_completed: isCompleted,
    });
  };

  const handleVideoEnded = async () => {
    const video = videoElementRef.current;
    if (!video) return;

    // Update UI state to show 100% complete
    setCurrentTime(video.duration);
    setProgressPercent(100);

    // Mark as completed in database
    const user = await supabase.auth.getUser();
    const userId = user.data.user?.id;
    if (!userId || !currentLessonData?.id) return;

    await supabase.from("user_video_progress").upsert({
      user_id: userId,
      video_id: currentLessonData?.id,
      watched_duration: Math.floor(video.duration),
      is_completed: true,
    });

    setCompletedLessons((prev) => new Set([...prev, currentLessonData.id]));

    console.log("Video completed and progress updated");

    const updatedCompletedLessons = new Set([
      ...completedLessons,
      currentLessonData.id,
    ]);
    const totalLessons =
      sections?.reduce(
        (total, section) => total + (section.lessons?.length || 0),
        0
      ) || 0;

    if (totalLessons > 0 && updatedCompletedLessons.size === totalLessons) {
      setCourseCompleted(true);
      // Course is complete, show certificate
      setTimeout(() => {
        setShowCertificate(true);
      }, 2000);
      return;
    }

    const nextLesson = getNextLesson();
    if (nextLesson) {
      setShowAutoAdvance(true);
      setAutoAdvanceCountdown(5);

      // Countdown timer
      countdownIntervalRef.current = setInterval(() => {
        setAutoAdvanceCountdown((prev) => {
          if (prev <= 1) {
            if (countdownIntervalRef.current) {
              clearInterval(countdownIntervalRef.current);
            }
            setShowAutoAdvance(false);

            // Move to next lesson
            setCurrentSectionIndex(nextLesson.sectionIndex);
            setCurrentLessonIndex(nextLesson.lessonIndex);

            // Expand the next section if it's different
            if (nextLesson.sectionIndex !== currentSectionIndex) {
              const nextSectionId = sections[nextLesson.sectionIndex]?.id;
              if (nextSectionId && !expandedSections.includes(nextSectionId)) {
                setExpandedSections((prev) => [...prev, nextSectionId]);
              }
            }

            // Reset video state
            setCurrentTime(0);
            setProgressPercent(0);
            setIsPlaying(false);

            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const handleStayHere = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    setShowAutoAdvance(false);
    setAutoAdvanceCountdown(0);
  };

  const handleNextLesson = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    const nextLesson = getNextLesson();
    if (nextLesson) {
      setCurrentSectionIndex(nextLesson.sectionIndex);
      setCurrentLessonIndex(nextLesson.lessonIndex);

      if (nextLesson.sectionIndex !== currentSectionIndex) {
        const nextSectionId = sections[nextLesson.sectionIndex]?.id;
        if (nextSectionId && !expandedSections.includes(nextSectionId)) {
          setExpandedSections((prev) => [...prev, nextSectionId]);
        }
      }

      setCurrentTime(0);
      setProgressPercent(0);
      setIsPlaying(false);
    }

    setShowAutoAdvance(false);
    setAutoAdvanceCountdown(0);
  };

  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  const toggleSection = (sectionId: number) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".video-container",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  console.log("Course Compoleted:", courseCompleted);

  useEffect(() => {
    if (courseCompleted && !emailSent && userProfile?.email) {
      const sendCompletionEmail = async () => {
        try {
          // Check localStorage to see if email was already sent for this course
          const emailKey = `course_email_sent_${AI_COURSE_ID}_${userProfile.id}`;
          const emailAlreadySent = localStorage.getItem(emailKey);

          if (emailAlreadySent) {
            setEmailSent(true);
            return;
          }

          setEmailSent(true); // Set flag before sending to prevent duplicate requests

          const response = await fetch("http://localhost:3001/api/send-email", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              to: userProfile.email,
              subject: `Congratulations on completing ${course.title}!`,
              text: `Dear ${
                userProfile.name || "Student"
              },\n\nCongratulations on successfully completing the course "${
                course.title
              }"!\n\nKeep up the great work!\n\nBest regards,\nYour Team`,
            }),
          });

          if (!response.ok) {
            console.error("Failed to send completion email.");
            setEmailSent(false); // Reset flag if email failed to send
          } else {
            console.log("Completion email sent successfully!");

            // Mark in localStorage that email was sent
            localStorage.setItem(emailKey, new Date().toISOString());
          }
        } catch (error) {
          console.error("Error sending completion email:", error);
          setEmailSent(false); // Reset flag if there was an error
        }
      };

      sendCompletionEmail();
    }
  }, [
    courseCompleted,
    emailSent,
    userProfile?.email,
    userProfile?.id,
    course.title,
    AI_COURSE_ID,
  ]);
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 max-w-md w-full border border-white/10 text-center"
            >
              {/* Celebration Animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", damping: 15 }}
                className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  🏆
                </motion.div>
              </motion.div>

              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-3xl font-bebas text-white mb-2"
              >
                Congratulations!
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-300 font-montserrat mb-6"
              >
                You've successfully completed the AI Masterclass! Your
                dedication to learning has earned you this certificate.
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 mb-6"
              >
                <h3 className="text-white font-montserrat font-semibold mb-2">
                  Course Completed
                </h3>
                <p className="text-gray-400 font-montserrat text-sm">
                  Master AI: The Ultimate Guide
                </p>
                <p className="text-green-400 font-montserrat text-sm mt-2">
                  100% Complete • {completedLessons.size} lessons
                </p>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="space-y-3"
              >
                <CertificateDownloadButton userProfile={userProfile} />

                <button
                  onClick={() => setShowCertificate(false)}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 mt-3 rounded-xl font-montserrat transition-colors"
                >
                  Close
                </button>
              </motion.div>

              {/* Confetti Animation */}
              <div className="absolute inset-0 pointer-events-none">
                {confettiElements.map((element) => (
                  <motion.div
                    key={element.id}
                    initial={{
                      y: -50,
                      x: element.initialX,
                      opacity: 1,
                      scale: element.initialScale,
                    }}
                    animate={{
                      y: 500,
                      x: element.animateX,
                      opacity: 0,
                      rotate: element.animateRotate,
                    }}
                    transition={{
                      duration: 3,
                      delay: element.delay,
                      repeat: Infinity,
                      repeatDelay: element.repeatDelay,
                    }}
                    className="absolute w-2 h-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="text-gray-400 hover:text-white transition-colors">
                <FaChevronLeft className="text-xl" />
              </button>
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-400 font-montserrat mb-1">
                  <span>AI Masterclass</span>
                  <span>•</span>
                  <span>
                    {sections?.[currentSectionIndex]?.title ||
                      course.currentSection}
                  </span>
                </div>
                <h1 className="text-xl font-bebas text-white">
                  {currentLessonData?.title || course.currentLesson}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-400" />
                  <span className="font-montserrat text-sm text-gray-300">
                    {course.rating}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaUsers className="text-blue-400" />
                  <span className="font-montserrat text-sm text-gray-300">
                    {course.students.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full transition-colors ${
                  isLiked ? "text-red-400" : "text-gray-400 hover:text-red-400"
                }`}
              >
                {isLiked ? <FaHeart /> : <FaRegHeart />}
              </button>

              <button className="text-gray-400 hover:text-white transition-colors">
                <FaShare />
              </button>
            </div>
          </div>

          {/* Updated Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm font-montserrat text-gray-400 mb-2">
              <span>Course Progress</span>
              <div className="flex items-center gap-2">
                <span>{courseProgress}% Complete</span>
                <span className="text-xs">
                  ({completedLessons.size} of{" "}
                  {sections?.reduce(
                    (total, section) => total + (section.lessons?.length || 0),
                    0
                  ) || 0}{" "}
                  lessons)
                </span>
              </div>

              {courseCompleted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <CertificateDownloadButton userProfile={userProfile} />
                </motion.div>
              )}
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                initial={{ width: "0%" }}
                animate={{ width: `${courseProgress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex pt-32">
        {/* Main Video Area */}
        <div
          className={`flex-1 transition-all duration-300 ${
            showSidebar ? "mr-96" : "mr-0"
          }`}
        >
          <div className="p-6 max-w-5xl mx-auto">
            {/* Video Player */}
            <div
              ref={videoRef}
              className="video-container relative bg-black rounded-2xl overflow-hidden shadow-2xl mb-8"
            >
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 relative">
                {/* Actual Video Element */}
                <video
                  ref={videoElementRef}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  className="w-full h-full object-cover"
                  src={currentLessonData?.video_url || "Course.mp4"}
                  onLoadedMetadata={(e) => {
                    setDuration((e.target as HTMLVideoElement).duration);
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />

                {showAutoAdvance && (
                  <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-gray-800 rounded-xl p-6 text-center max-w-md mx-4 border border-white/20">
                      <FaCheckCircle className="text-green-400 text-4xl mx-auto mb-4" />
                      <h3 className="text-white font-bebas text-xl mb-2">
                        Lesson Complete!
                      </h3>
                      <p className="text-gray-300 font-montserrat mb-4">
                        Moving to next lesson in {autoAdvanceCountdown}{" "}
                        seconds...
                      </p>
                      <div className="flex gap-3 justify-center">
                        <button
                          onClick={handleStayHere}
                          className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg font-montserrat text-sm transition-colors"
                        >
                          Stay Here
                        </button>
                        <button
                          onClick={handleNextLesson}
                          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-montserrat text-sm transition-colors"
                        >
                          Next Lesson
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Play/Pause Overlay (only show when paused) */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="text-center">
                      <button
                        onClick={() => {
                          const video = videoElementRef.current;
                          if (video) {
                            video.play();
                          }
                        }}
                        className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 mb-4 hover:bg-white/30 transition-colors"
                      >
                        <FaPlay className="text-white text-2xl ml-1" />
                      </button>
                      <p className="text-white/80 font-montserrat">
                        {currentLessonData?.title ||
                          "Understanding AI Landscape - Deep Dive"}
                      </p>
                    </div>
                  </div>
                )}

                {/* Video Controls */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div
                        className="w-full bg-white/20 rounded-full h-1 cursor-pointer"
                        onClick={(e) => {
                          const video = videoElementRef.current;
                          if (video) {
                            const rect =
                              e.currentTarget.getBoundingClientRect();
                            const percent =
                              (e.clientX - rect.left) / rect.width;
                            video.currentTime = percent * video.duration;
                          }
                        }}
                      >
                        <div
                          className="bg-blue-500 h-1 rounded-full relative transition-all duration-200"
                          style={{ width: `${progressPercent}%` }}
                        >
                          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>

                    {/* Control Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => {
                            const video = videoElementRef.current;
                            if (video) {
                              if (isPlaying) {
                                video.pause();
                              } else {
                                video.play();
                              }
                            }
                          }}
                          className="text-white text-xl hover:text-blue-400 transition-colors"
                        >
                          {isPlaying ? <FaPause /> : <FaPlay />}
                        </button>

                        <div className="flex items-center gap-2">
                          <FaVolumeUp className="text-white" />
                          <div
                            className="w-20 bg-white/20 rounded-full h-1 cursor-pointer"
                            onClick={(e) => {
                              const video = videoElementRef.current;
                              if (video) {
                                const rect =
                                  e.currentTarget.getBoundingClientRect();
                                const percent =
                                  (e.clientX - rect.left) / rect.width;
                                video.volume = percent;
                                setVolume(percent * 100);
                              }
                            }}
                          >
                            <div
                              className="bg-white h-1 rounded-full transition-all duration-200"
                              style={{ width: `${volume}%` }}
                            />
                          </div>
                        </div>

                        <span className="text-white font-montserrat text-sm">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setIsBookmarked(!isBookmarked)}
                          className={`text-xl transition-colors ${
                            isBookmarked
                              ? "text-yellow-400"
                              : "text-white hover:text-yellow-400"
                          }`}
                        >
                          {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
                        </button>

                        <div className="relative">
                          <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="text-white text-xl hover:text-blue-400 transition-colors"
                          >
                            <FaCog />
                          </button>

                          <AnimatePresence>
                            {showSettings && (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-full right-0 mb-2 bg-gray-800 rounded-lg p-4 min-w-[200px] border border-white/10"
                              >
                                <div className="space-y-3">
                                  <div>
                                    <span className="text-white font-montserrat text-sm block mb-2">
                                      Playback Speed
                                    </span>
                                    <div className="flex gap-2 flex-wrap">
                                      {[0.5, 0.75, 1, 1.25, 1.5, 2].map(
                                        (speed) => (
                                          <button
                                            key={speed}
                                            onClick={() => {
                                              const video =
                                                videoElementRef.current;
                                              if (video) {
                                                video.playbackRate = speed;
                                                setPlaybackSpeed(speed);
                                              }
                                            }}
                                            className={`px-2 py-1 rounded text-xs font-montserrat transition-colors ${
                                              playbackSpeed === speed
                                                ? "bg-blue-500 text-white"
                                                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                            }`}
                                          >
                                            {speed}x
                                          </button>
                                        )
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <button
                          onClick={() => {
                            const video = videoElementRef.current;
                            if (video) {
                              if (video.requestFullscreen) {
                                video.requestFullscreen();
                              }
                            }
                          }}
                          className="text-white text-xl hover:text-blue-400 transition-colors"
                        >
                          <FaExpand />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson Tabs */}
            <div className="border-b border-white/10 mb-6">
              <div className="flex space-x-8">
                {["overview", "notes", "resources"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`pb-4 px-1 font-montserrat text-sm transition-colors border-b-2 ${
                      selectedTab === tab
                        ? "text-blue-400 border-blue-400"
                        : "text-gray-400 hover:text-white border-transparent"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="py-6">
              <AnimatePresence mode="wait">
                {selectedTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bebas text-white mb-4">
                      {currentLessonData?.title || "Understanding AI Landscape"}
                    </h3>
                    <p className="text-gray-300 font-montserrat leading-relaxed mb-6">
                      {currentLessonData?.description ||
                        "In this comprehensive lesson, we'll explore the current AI landscape and understand how different AI technologies are reshaping industries. You'll learn about the major AI categories, their applications, and how to identify the best tools for your specific needs."}
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                        <h4 className="font-bebas text-white mb-2">
                          What You'll Learn
                        </h4>
                        <ul className="text-gray-400 font-montserrat text-sm space-y-1">
                          <li>• AI categories and types</li>
                          <li>• Industry applications</li>
                          <li>• Tool selection criteria</li>
                          <li>• Future trends</li>
                        </ul>
                      </div>

                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                        <h4 className="font-bebas text-white mb-2">
                          Prerequisites
                        </h4>
                        <ul className="text-gray-400 font-montserrat text-sm space-y-1">
                          <li>• Basic computer skills</li>
                          <li>• Interest in AI technology</li>
                          <li>• Open mindset</li>
                        </ul>
                      </div>

                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                        <h4 className="font-bebas text-white mb-2">Duration</h4>
                        <div className="text-gray-400 font-montserrat text-sm">
                          <p>26 minutes</p>
                          <p className="text-blue-400 mt-1">
                            + 15 min practice
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedTab === "notes" && (
                  <motion.div
                    key="notes"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bebas text-white">
                        My Notes
                      </h3>
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-montserrat text-sm transition-colors">
                        Add Note
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-blue-400 font-montserrat text-sm">
                            04:23
                          </span>
                          <span className="text-gray-400 font-montserrat text-xs">
                            2 minutes ago
                          </span>
                        </div>
                        <p className="text-gray-300 font-montserrat">
                          Key insight: AI landscape is divided into 3 main
                          categories - Generative AI, Predictive AI, and
                          Automation AI.
                        </p>
                      </div>

                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-blue-400 font-montserrat text-sm">
                            07:15
                          </span>
                          <span className="text-gray-400 font-montserrat text-xs">
                            5 minutes ago
                          </span>
                        </div>
                        <p className="text-gray-300 font-montserrat">
                          Remember: Always consider the cost vs. benefit when
                          choosing AI tools for business.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedTab === "resources" && (
                  <motion.div
                    key="resources"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bebas text-white mb-6">
                      Lesson Resources
                    </h3>

                    <div className="grid gap-4">
                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FaFileDownload className="text-blue-400" />
                          <div>
                            <p className="text-white font-montserrat font-semibold">
                              AI Landscape Map
                            </p>
                            <p className="text-gray-400 font-montserrat text-sm">
                              PDF • 2.3 MB
                            </p>
                          </div>
                        </div>
                        <button className="text-blue-400 hover:text-blue-300 transition-colors font-montserrat text-sm">
                          Download
                        </button>
                      </div>

                      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FaFileDownload className="text-blue-400" />
                          <div>
                            <p className="text-white font-montserrat font-semibold">
                              Tool Comparison Sheet
                            </p>
                            <p className="text-gray-400 font-montserrat text-sm">
                              Excel • 1.8 MB
                            </p>
                          </div>
                        </div>
                        <button className="text-blue-400 hover:text-blue-300 transition-colors font-montserrat text-sm">
                          Download
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div
              initial={{ x: 384 }}
              animate={{ x: 0 }}
              exit={{ x: 384 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-32 h-[calc(100vh-128px)] w-96 bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl border-l border-white/10 overflow-y-auto"
            >
              {/* Sidebar Header */}
              <div className="p-6 border-b border-white/10 sticky top-0 bg-black/50 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bebas text-white">
                    Course Content
                  </h2>
                  <button
                    onClick={() => setShowSidebar(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <FaChevronRight />
                  </button>
                </div>
                <div className="text-sm text-gray-400 font-montserrat">
                  <span>
                    {sections?.length || 0} sections •{" "}
                    {sections?.reduce(
                      (total, section) =>
                        total + (section.lessons?.length || 0),
                      0
                    ) || 0}{" "}
                    lessons •{" "}
                    {formatDuration(
                      sections?.reduce((total, section) => {
                        const sectionDuration =
                          section.lessons?.reduce(
                            (lessonTotal: number, lesson: any) => {
                              const duration = parseDuration(
                                lesson.duration || "0"
                              );
                              return lessonTotal + duration;
                            },
                            0
                          ) || 0;
                        return total + sectionDuration;
                      }, 0) || 0
                    )}
                  </span>
                </div>
              </div>

              {/* Sections */}
              <div className="space-y-4">
                {sections && sections.length > 0 ? (
                  sections.map((section, sectionIndex) => {
                    const isExpanded = expandedSections.includes(section.id);
                    const sectionCompleted = isSectionComplete(section);

                    return (
                      <div
                        key={section.id}
                        className={`backdrop-blur-xl border rounded-xl overflow-hidden transition-colors ${
                          sectionCompleted
                            ? "bg-green-500/10 border-green-400/30"
                            : "bg-white/5 border-white/10"
                        }`}
                      >
                        {/* Section Header */}
                        <button
                          className="w-full p-4 text-left hover:bg-white/5 transition-colors"
                          onClick={() => toggleSection(section.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {sectionCompleted ? (
                                <FaCheckCircle className="text-green-400 text-lg" />
                              ) : (
                                <div className="w-5 h-5 border-2 border-gray-600 rounded-full"></div>
                              )}
                              <div>
                                <h3
                                  className={`font-montserrat font-semibold transition-colors ${
                                    sectionCompleted
                                      ? "text-green-400"
                                      : "text-white"
                                  }`}
                                >
                                  {section.title}
                                </h3>
                                <p className="text-gray-400 font-montserrat text-sm">
                                  {section.lessons?.length || 0} lessons •{" "}
                                  {formatDuration(
                                    section.lessons?.reduce(
                                      (lessonTotal: number, lesson: any) => {
                                        const duration = parseDuration(
                                          lesson.duration || "0"
                                        );
                                        return lessonTotal + duration;
                                      },
                                      0
                                    ) || 0
                                  )}
                                  {sectionCompleted && (
                                    <span className="text-green-400 ml-2">
                                      • Complete
                                    </span>
                                  )}
                                </p>
                              </div>
                            </div>
                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                              className={`transition-colors ${
                                sectionCompleted
                                  ? "text-green-400"
                                  : "text-gray-400"
                              }`}
                            >
                              <FaChevronDown />
                            </motion.div>
                          </div>
                        </button>

                        {/* Lessons Dropdown */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className={`overflow-hidden border-t transition-colors ${
                                sectionCompleted
                                  ? "border-green-400/30"
                                  : "border-white/10"
                              }`}
                            >
                              <div className="space-y-1">
                                {section.lessons &&
                                section.lessons.length > 0 ? (
                                  section.lessons.map(
                                    (lesson: any, lessonIndex: number) => {
                                      const isCurrentLesson =
                                        currentSectionIndex === sectionIndex &&
                                        currentLessonIndex === lessonIndex;
                                      // Check if lesson is completed using our state
                                      const isCompleted = completedLessons.has(
                                        lesson.id
                                      );

                                      return (
                                        <motion.button
                                          key={`${section.id}-${lessonIndex}`}
                                          initial={{ opacity: 0, x: -10 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{
                                            duration: 0.2,
                                            delay: lessonIndex * 0.05,
                                          }}
                                          onClick={async () => {
                                            setCurrentSectionIndex(
                                              sectionIndex
                                            );
                                            setCurrentLessonIndex(lessonIndex);
                                            const video =
                                              videoElementRef.current;
                                            if (video) video.load();

                                            const user =
                                              await supabase.auth.getUser();
                                            const userId = user.data.user?.id;

                                            if (userId) {
                                              await supabase
                                                .from("user_video_progress")
                                                .upsert({
                                                  user_id: userId,
                                                  video_id: lesson.id,
                                                  watched_duration: 0,
                                                  is_completed: false,
                                                });
                                            }
                                          }}
                                          className={`w-full p-4 text-left hover:bg-white/5 transition-colors ${
                                            isCurrentLesson
                                              ? "bg-blue-500/20 border-l-4 border-blue-400"
                                              : ""
                                          }`}
                                        >
                                          <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                              {isCompleted ? (
                                                <FaCheckCircle className="text-green-400 text-sm" />
                                              ) : isCurrentLesson ? (
                                                <FaPlayCircle className="text-blue-400 text-sm" />
                                              ) : (
                                                <FaRegCircle className="text-gray-500 text-sm" />
                                              )}

                                              <div>
                                                <p
                                                  className={`font-montserrat text-sm ${
                                                    isCurrentLesson
                                                      ? "text-white font-semibold"
                                                      : "text-gray-300"
                                                  }`}
                                                >
                                                  {lesson.title ||
                                                    `Lesson ${lessonIndex + 1}`}
                                                </p>
                                              </div>
                                            </div>
                                            <span className="text-gray-400 font-montserrat text-xs">
                                              {lesson.duration || "0 min"}
                                            </span>
                                          </div>
                                        </motion.button>
                                      );
                                    }
                                  )
                                ) : (
                                  <div className="p-4 text-center text-gray-400 font-montserrat text-sm">
                                    No lessons available
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center text-gray-400 font-montserrat">
                    Loading course content...
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sidebar Toggle Button */}
        {!showSidebar && (
          <button
            onClick={() => setShowSidebar(true)}
            className="fixed right-6 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-xl border border-white/20 text-white p-3 rounded-full z-30 hover:bg-white/20 transition-colors"
          >
            <FaChevronLeft />
          </button>
        )}
      </div>
    </div>
  );
}
