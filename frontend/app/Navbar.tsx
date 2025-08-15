"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import LabsLogo from "./components/LabsLogo";
import { useAuth } from "../lib/auth-context";
import { FaUser, FaSignOutAlt } from "react-icons/fa";

// Animated Link Component with wipe-up effect
const AnimatedNavLink = ({
  href,
  label,
  onClick,
  className = "",
}: {
  href: string;
  label: string;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  className?: string;
}) => {
  return (
    <Link
      href={href}
      onClick={(e) => onClick(e, href)}
      className={`relative overflow-hidden group ${className}`}
    >
      <div className="relative">
        {/* Original text */}
        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
          {label}
        </span>

        {/* Duplicate text that slides up from below */}
        <span className="absolute top-full left-0 w-full transition-transform duration-300 group-hover:-translate-y-full">
          {label}
        </span>
      </div>
    </Link>
  );
};

const Navbar = () => {
  const { scrollY } = useScroll();
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { user, loading, signOut } = useAuth();

  // Check if we're on the auth page
  const isAuthPage = pathname === "/auth";

  const handleSignOut = async () => {
    await signOut();
    setShowProfileMenu(false);
    router.push("/");
  };

  // Transform values for width and padding (desktop only)
  const width = useTransform(scrollY, [0, 100], ["100vw", "70%"]);
  const padding = useTransform(scrollY, [0, 100], ["0px", "16px"]);
  const background = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.95)"]
  );

  useEffect(() => {
    const updateScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", updateScroll);
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showProfileMenu &&
        !(event.target as Element).closest(".profile-menu-container")
      ) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showProfileMenu]);

  const navLinks: { href: string; target: string; label: string }[] = [
    { href: "https://jayasim.com", target: "_blank", label: "About" },
    // { href: "/youtube-blueprint", label: "YouTube Blueprint Course" },
    // { href: "/chatgpt-course", label: "ChatGPT Course" },
    { href: "/ebooks", target: "_self", label: "E Books" },
    { href: "/crypto", target: "_self", label: "Crypto" },
    { href: "/ai-masterclass", target: "_self", label: "AI Masterclass" },
  ];

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    router.push(href);
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Navbar - Simple fixed design */}
      <div className="md:hidden">
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 h-16 flex items-center justify-between px-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavigation(e, "/")}
            className="flex items-center font-bebas text-xl font-bold"
          >
            <LabsLogo
              isDark={true}
              size="sm"
              className="transition-all duration-300"
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-black transform transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-black transform transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>

          {/* Mobile Menu */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: isMobileMenuOpen ? "0%" : "100%" }}
            transition={{
              type: "tween",
              duration: 0.4,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="fixed top-0 right-0 h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black z-40 flex flex-col"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                  backgroundSize: "30px 30px",
                }}
              ></div>
            </div>

            {/* Header with close button */}
            <div className="flex justify-between items-center p-6 pt-20 relative z-10">
              <div className="flex items-center">
                <LabsLogo
                  isDark={false}
                  size="md"
                  className="transition-all duration-300"
                />
                <span className="ml-3 font-bebas text-white text-xl tracking-wider">
                  DIGITAL EDUCATION
                </span>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-white hover:text-gray-300 transition-colors"
                aria-label="Close menu"
              >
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 flex flex-col justify-center px-8 space-y-8 relative z-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{
                    opacity: isMobileMenuOpen ? 1 : 0,
                    x: isMobileMenuOpen ? 0 : 50,
                  }}
                  transition={{
                    delay: isMobileMenuOpen ? index * 0.1 + 0.2 : 0,
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                  className="relative group"
                >
                  <Link
                    href={link.href}
                    className="block text-white text-2xl md:text-3xl font-bebas tracking-wider hover:text-blue-400 transition-all duration-300 transform hover:translate-x-4 hover:scale-105"
                    onClick={(e) => handleNavigation(e, link.href)}
                  >
                    <div className="flex items-center">
                      <span className="group-hover:text-blue-400 transition-colors duration-300">
                        →
                      </span>
                      <span className="ml-4">{link.label}</span>
                    </div>

                    {/* Animated underline */}
                    <div className="h-px bg-gradient-to-r from-blue-400 to-purple-500 w-0 group-hover:w-full transition-all duration-500 mt-2 ml-8"></div>
                  </Link>
                </motion.div>
              ))}

              {/* Auth/Profile Button */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{
                  opacity: isMobileMenuOpen ? 1 : 0,
                  y: isMobileMenuOpen ? 0 : 30,
                }}
                transition={{
                  delay: isMobileMenuOpen ? navLinks.length * 0.1 + 0.3 : 0,
                  duration: 0.4,
                  ease: "easeOut",
                }}
                className="pt-8 space-y-4"
              >
                {user ? (
                  <>
                    <Link
                      href="/profile"
                      className="block w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-center flex items-center justify-center"
                      onClick={(e) => {
                        handleNavigation(e, "/profile");
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <FaUser className="mr-2" />
                      Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleSignOut();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-center flex items-center justify-center"
                    >
                      <FaSignOutAlt className="mr-2" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth"
                    className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                    onClick={(e) => {
                      handleNavigation(e, "/auth");
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Get Started
                  </Link>
                )}
              </motion.div>
            </div>

            {/* Footer */}
            <div className="p-6 text-center relative z-10">
              <p className="text-gray-400 text-sm font-montserrat">
                Transform your career with premium digital education
              </p>
            </div>
          </motion.div>

          {/* Backdrop overlay */}
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
        </nav>
      </div>

      {/* Desktop Navbar - Animated design */}
      <div className="hidden md:block">
        <div
          className={`fixed top-0 left-0 w-full flex justify-center z-50 ${
            isAuthPage ? "text-white" : isScrolled ? "text-black" : "text-white"
          }`}
        >
          <motion.nav
            style={
              isAuthPage
                ? {}
                : {
                    width,
                    background,
                    padding,
                  }
            }
            className={`
              flex items-center justify-between
              h-16 backdrop-blur-sm relative
              ${
                isAuthPage
                  ? "w-full bg-black/20 px-8 md:px-16"
                  : `transition-all duration-300 ease-in-out ${
                      isScrolled
                        ? "rounded-full shadow-lg mt-4 px-8"
                        : "px-8 md:px-16"
                    }`
              }
            `}
          >
            {/* Logo */}
            <Link
              href="/"
              onClick={(e) => handleNavigation(e, "/")}
              className="flex items-center font-bebas text-xl font-bold"
            >
              <LabsLogo
                isDark={isAuthPage ? false : isScrolled}
                size={isAuthPage ? "md" : isScrolled ? "sm" : "md"}
                className={isAuthPage ? "" : "transition-all duration-300"}
              />
            </Link>

            {/* Desktop Navigation */}
            <div
              className={`${
                isAuthPage
                  ? "flex gap-8"
                  : isScrolled
                  ? "hidden md:flex gap-8 text-sm"
                  : "flex gap-16"
              }`}
            >
              {navLinks.map((link) => (
                <AnimatedNavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  onClick={handleNavigation}
                  className={`transition-colors font-montserrat font-medium ${
                    isAuthPage
                      ? "hover:text-gray-300"
                      : isScrolled
                      ? "hover:text-black"
                      : "hover:text-white"
                  }`}
                />
              ))}
            </div>

            {/* Desktop Auth/Profile Button */}
            <div className="relative profile-menu-container">
              {user ? (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className={`${
                      isAuthPage
                        ? "mr-4 bg-white/10 text-white px-4 py-2 rounded-full hover:bg-white/20 border border-white/20 transition-colors"
                        : isScrolled
                        ? "mr-0 bg-black text-white px-4 py-2 rounded-full hover:bg-white hover:text-black outline-1 outline-black transition-colors"
                        : "mr-4 bg-white text-black px-4 py-2 rounded-full hover:bg-black hover:text-white outline-1 outline-white transition-colors"
                    } font-montserrat font-medium flex items-center space-x-2`}
                  >
                    <FaUser className="w-4 h-4" />
                    <span>Profile</span>
                  </button>

                  {/* Profile Dropdown */}
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50"
                    >
                      <Link
                        href="/profile"
                        onClick={(e) => {
                          handleNavigation(e, "/profile");
                          setShowProfileMenu(false);
                        }}
                        className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <FaUser className="w-4 h-4 mr-3" />
                        <span className="font-montserrat">View Profile</span>
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <FaSignOutAlt className="w-4 h-4 mr-3" />
                        <span className="font-montserrat">Sign Out</span>
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  whileHover={isAuthPage ? {} : { scale: 1.05 }}
                  whileTap={isAuthPage ? {} : { scale: 0.95 }}
                >
                  <Link
                    href="/auth"
                    onClick={(e) => handleNavigation(e, "/auth")}
                    className={`${
                      isAuthPage
                        ? "mr-4 bg-white/10 text-white px-4 py-2 rounded-full hover:bg-white/20 border border-white/20 transition-colors"
                        : isScrolled
                        ? "mr-0 bg-black text-white px-4 py-2 rounded-full hover:bg-white hover:text-black outline-1 outline-black transition-colors"
                        : "mr-4 bg-white text-black px-4 py-2 rounded-full hover:bg-black hover:text-white outline-1 outline-white transition-colors"
                    } font-montserrat font-medium overflow-hidden group block`}
                  >
                    <div className="relative">
                      <span
                        className={`block ${
                          isAuthPage ? "" : "transition-transform duration-300"
                        }`}
                      >
                        Register
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
