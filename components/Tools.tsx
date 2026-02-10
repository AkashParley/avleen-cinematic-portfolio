"use client";

import { motion } from "framer-motion";

const tools = [
  {
    name: "Adobe Premiere Pro",
    logo: "/images/tools/finalcut.png",
  },
  {
    name: "After Effects",
    logo: "/images/tools/fl.png",
  },
  {
    name: "DaVinci Resolve",
    logo: "/images/tools/DaVinci.png",
  },
  {
    name: "Photoshop",
    logo: "/images/tools/figma.png",
  },
  
];

export default function Tools() {
  return (
    <section id="tools" className="section-tight bg-black text-white">
      <div className="flex justify-center">
       <div className="flex flex-wrap justify-center gap-x-16 gap-y-12 max-w-3xl">

        {/* SECTION LABEL */}
        <p className="text-xs uppercase tracking-[0.45em] text-zinc-400 mb-10">
          Tools
        </p>

        {/* LOGO ROW */}
        <div className="flex flex-wrap items-center gap-x-16 gap-y-10">

          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center"
            >
              <div className="h-10 md:h-12 flex items-center">
                <img
                  src={tool.logo}
                  alt={tool.name}
                  className="
                    max-h-full
                    max-w-[120px]
                    object-contain
                    opacity-70
                    transition-opacity duration-300
                    hover:opacity-100
                  "
                />
              </div>
            </motion.div>
          ))}

        </div>
        </div>
      </div>
    </section>
  );
}
