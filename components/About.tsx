"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen text-white"
      style={{
        backgroundImage: "url('/images/about.png')",
        backgroundSize: "cover",
        backgroundPosition: "right top",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/99" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="w-full lg:w-1/2 px-8 lg:px-24 pt-40 space-y-10">

          {/* Section label */}
          <motion.h1
            className="text-7xl sm:text-8xl md:text-9xl font-semibold leading-[1.02]"
            initial={{ opacity: 10, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            About Me
          </motion.h1>

          {/* Main heading — BIGGER */}
          <motion.h3
            className="text-3xl sm:text-7xl md:text-8xl font-semibold leading-[1.02] text-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Crafting cinematic brand stories
            <span className="block text-zinc-400">
            
            </span>
          </motion.h3>

          {/* Emphasis line (fills space visually) */}
          <motion.p
            className="text-xl md:text-2xl text-white/90 max-w-3xl leading-snug"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            Visual storytelling rooted in emotion, precision, and brand clarity.
          </motion.p>

          {/* Paragraph 1 */}
          <motion.p
            className="max-w-3xl text-lg leading-relaxed text-white/85"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            I am Avleen Singh, a dedicated filmmaker with over 5 years of professional experience specializing in high-impact commercial content and digital advertising. My approach blends the technical precision of cinematography and video direction with a strategic mindset for branded storytelling, ensuring every project not only looks stunning but also resonates deeply with the target audience.
          </motion.p>

          {/* Paragraph 2 */}
          <motion.p
            className="max-w-3xl text-lg leading-relaxed text-white/75"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            Throughout my career, I have honed a versatile skill set that spans video editing and end-to-end content creation, allowing me to maintain creative integrity from concept to final cut. I’ve had the privilege of collaborating on high-profile projects, including movie promotions and YouTube content with industry icons like Diljit Dosanjh and Sahibnoor Singh. Whether I am directing a brand film or crafting a digital campaign, my goal remains the same: to deliver visually compelling narratives that meet client objectives with a perfect balance of precision and creativity.
          </motion.p>

        </div>
      </div>
    </section>
  );
}
