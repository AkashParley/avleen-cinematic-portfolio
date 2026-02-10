"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    year: "2020",
    role: "Filmmaker",
    company: "Pyramid Club",
    location: "Dehradun",
    description:
      "Produced short films and YouTube content with a strong focus on narrative structure, pacing, and visual storytelling.",
  },
  {
    year: "2023",
    role: "Video Director",
    company: "Katmans Gastro Pub",
    location: "Dehradun",
    description:
      "Directed commercial ad films and branded visual content focused on lifestyle, hospitality, and promotional campaigns.",
  },
  {
    year: "2025",
    role: "Freelance Filmmaker",
    company: "Independent",
    location: "Pan India",
    description:
      "Collaborating with brands on commercials, digital films, and campaign-driven visual storytelling.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section bg-black text-white">
      <div className="section-inner">

        {/* SECTION LABEL */}
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.p>

        {/* SECTION TITLE */}
        <motion.h2
          className="section-title mb-20"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Professional journey.
        </motion.h2>

        {/* TIMELINE */}
        <div className="relative max-w-3xl">

          {/* Vertical line */}
          <div className="absolute left-[44px] top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-20">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative grid grid-cols-[90px_1fr] gap-12"
              >
                {/* YEAR */}
                <span className="text-sm text-zinc-500 pt-1">
                  {exp.year}
                </span>

                {/* DOT */}
                <span className="absolute left-[40px] top-[6px] w-2 h-2 rounded-full bg-white/40" />

                {/* CONTENT */}
                <div className="space-y-3">
                  <h3 className="text-lg font-medium">
                    {exp.role} — {exp.company}
                  </h3>

                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                    {exp.location}
                  </p>

                  <p className="text-base text-zinc-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

       

      </div>
    </section>
  );
}
