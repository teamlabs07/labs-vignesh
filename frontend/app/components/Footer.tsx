"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Focus", href: "/focus" },
    { name: "E-Books", href: "/ebooks" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="w-[90%] mx-auto rounded-t-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-12 px-4 md:px-8 lg:px-16 border border-gray-700/30">
      {/* Dots Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10 rounded-t-3xl">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "24px 24px",
          }}
        ></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left column with logo and description */}
          <div className="space-y-8">
            {/* LABS Logo */}
            <div className="flex items-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-xl mr-3">
                <span className="text-lg font-bebas text-white tracking-wider">
                  LABS
                </span>
              </div>
              <span className="font-bebas text-2xl text-white tracking-wider">
                DIGITAL EDUCATION
              </span>
            </div>

            {/* Description */}
            <div className="space-y-3 max-w-md">
              <p className="text-lg text-white font-montserrat leading-relaxed">
                Transforming careers through premium digital education.
              </p>
              <p className="text-base text-gray-300 font-montserrat leading-relaxed">
                Join thousands of students mastering AI, content creation, and
                digital marketing.
              </p>
              <p className="text-sm text-gray-400 font-montserrat">
                Your success story starts here.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-blue-400 text-sm font-semibold font-bebas tracking-wider bg-blue-400/10 px-3 py-1 rounded-full inline-block">
                QUICK LINKS:
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-gray-300 hover:text-blue-400 text-sm font-montserrat transition duration-300 hover:translate-x-1"
                  >
                    → {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Copyright and policy links */}
            <div className="space-y-4 pt-8 border-t border-gray-700/50">
              <p className="text-gray-400 text-sm font-montserrat">
                © {currentYear} LABS. All Rights Reserved.
              </p>
              <div className="flex items-center space-x-4">
                <Link
                  href="/privacy-policy"
                  className="text-gray-400 hover:text-blue-400 text-sm transition duration-300 font-montserrat"
                >
                  Privacy Policy
                </Link>
                <span className="text-gray-600">•</span>
                <Link
                  href="/terms"
                  className="text-gray-400 hover:text-blue-400 text-sm transition duration-300 font-montserrat"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          {/* Right column with contact and social icons */}
          <div className="flex flex-col justify-center md:items-end">
            {/* Contact Info */}
            <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/40 p-6 rounded-2xl w-full max-w-md mb-6">
              <h3 className="text-blue-400 text-sm font-semibold font-bebas tracking-wider bg-blue-400/10 px-3 py-1 rounded-full inline-block mb-4">
                GET IN TOUCH:
              </h3>
              <div className="space-y-3">
                <p className="text-white font-montserrat text-sm">
                  <span className="text-gray-400">Email:</span>{" "}
                  hello@labs.education
                </p>
                <p className="text-white font-montserrat text-sm">
                  <span className="text-gray-400">Support:</span>{" "}
                  support@labs.education
                </p>
                <p className="text-gray-300 font-montserrat text-xs leading-relaxed">
                  Ready to transform your career? Reach out to our team for
                  personalized guidance.
                </p>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex space-x-4 justify-center md:justify-end">
              <Link
                href="https://youtube.com/@labs"
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-600 hover:border-blue-400 hover:bg-blue-400/10 transition duration-300 group">
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
              </Link>

              <Link
                href="https://instagram.com/labs.education"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-600 hover:border-pink-400 hover:bg-pink-400/10 transition duration-300 group">
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-pink-400 transition duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </Link>

              <Link
                href="https://twitter.com/labs_education"
                aria-label="X (Twitter)"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-600 hover:border-gray-300 hover:bg-gray-300/10 transition duration-300 group">
                  <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-gray-300 transition duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
              </Link>

              <Link
                href="https://linkedin.com/company/labs-education"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-600 hover:border-blue-500 hover:bg-blue-500/10 transition duration-300 group">
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition duration-300"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
