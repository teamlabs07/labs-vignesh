"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about.JPG"
          alt="About us - Digital learning and content creation"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Gradient Overlay - Dark left to light right */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/70 to-black/20"></div>

      {/* Content Container */}
      <div className="relative z-20 h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-7xl font-bebas text-white mb-6 tracking-wider">
                  ABOUT US
                </h2>
                <p className="text-lg md:text-xl text-gray-300 font-montserrat leading-relaxed mb-8">
                  We're passionate about empowering creators and professionals
                  with cutting-edge digital skills. Our mission is to bridge the
                  gap between traditional learning and the fast-evolving digital
                  landscape.
                </p>
                <p className="text-lg text-gray-300 font-montserrat leading-relaxed">
                  From AI mastery to content creation, we provide premium
                  educational experiences that transform how you work, create,
                  and succeed in the digital age.
                </p>
              </motion.div>

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {/* YouTube Button */}
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#FF0000" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-red-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3 justify-center"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  YouTube
                </motion.button>

                {/* Portfolio Button */}
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#1f2937" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-900 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3 justify-center"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  Portfolio
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-6 pt-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bebas text-white mb-1">
                    5K+
                  </div>
                  <div className="text-sm text-gray-400 font-montserrat">
                    Students
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bebas text-white mb-1">
                    100+
                  </div>
                  <div className="text-sm text-gray-400 font-montserrat">
                    Videos
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bebas text-white mb-1">
                    95%
                  </div>
                  <div className="text-sm text-gray-400 font-montserrat">
                    Success
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right side - Empty space to show the image */}
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
