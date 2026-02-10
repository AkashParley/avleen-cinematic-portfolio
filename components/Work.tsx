"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Mood-Driven Short Film Series",
    category: "YouTube · Short Film",
    description:
      "A cinematic short film series focused on mood, atmosphere, and visual storytelling. Designed to evoke emotion through lighting, composition, and pacing.",
    image: "/images/work/project1.jpg",
    link: "https://youtu.be/bn2olA4ANUo?si=64ou3Qe8h5Y_WJuN",
  },
  {
    title: "Branded YouTube Visuals",
    category: "YouTube · Digital Film",
    description:
      "Visually driven digital films crafted to elevate brand presence through cinematic framing, controlled lighting, and storytelling-led editing.",
    image: "/images/work/project2.jpg",
    link: "https://youtu.be/O6BgaGPVp34?si=bw1uv-1HcxemLiHO",
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="section bg-black text-white">
      <div className="section-inner">

        {/* SECTION LABEL */}
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Selected Work
        </motion.p>

        {/* SECTION TITLE */}
        <motion.h2
          className="section-title mb-20"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Visual stories designed to be felt.
        </motion.h2>

        {/* PROJECTS */}
        <div className="space-y-28">

          {projects.map((project, i) => (
            <motion.a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="group block"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-[32px] mb-12">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full h-[56vh] object-cover
                    brightness-[0.7]
                    contrast-[1.05]
                    transition-transform duration-[1200ms] ease-out
                    group-hover:scale-[1.04]
                  "
                />
                {/* subtle overlay */}
                <div className="absolute inset-0 bg-black/20" />
              </div>

              {/* TEXT */}
              <div className="max-w-2xl space-y-4">
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">
                  {project.category}
                </p>

                <h3 className="text-3xl md:text-4xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                  {project.description}
                </p>

                <span className="inline-block pt-4 text-sm uppercase tracking-[0.3em] text-zinc-400 group-hover:text-white transition">
                  Watch on YouTube →
                </span>
              </div>

              {/* DIVIDER BETWEEN PROJECTS */}
              {i !== projects.length - 1 && (
                <div className="section-divider mt-28" />
              )}
            </motion.a>
          ))}

        </div>

      </div>
    </section>
  );
}
