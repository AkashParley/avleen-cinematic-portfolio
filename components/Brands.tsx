"use client";

import { motion } from "framer-motion";

const brands = [
  {
    name: "Mamaearth",
    tagline: "Skincare Campaign Film",
    logo: "/images/brands/mamaearth.jpg",
  },
  {
    name: "Flipkart",
    tagline: "Smartphone Advertisement",
    logo: "/images/brands/flipkart.png",
  },
  {
    name: "Pro Ultimate Gym",
    tagline: "Fitness Brand Commercial",
    logo: "/images/brands/proultimate.png",
  },
];

export default function Brands() {
  return (
    <section id="brands" className="section bg-black text-white">
      <div className="section-inner">

        {/* SECTION LABEL */}
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Brands
        </motion.p>

        {/* SECTION TITLE */}
        <motion.h2
          className="section-title mb-20"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Trusted by leading brands.
        </motion.h2>

        {/* LOGO GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-20 gap-x-16 items-center">

          {brands.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              {/* LOGO (SUBTLE & NORMALIZED) */}
              <div className="h-14 md:h-16 flex items-center justify-center">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="
                    max-h-full
                    max-w-[140px]
                    object-contain
                    opacity-60
                    contrast-90
                    saturate-90
                    transition-all duration-300
                    hover:opacity-100
                    hover:contrast-100
                    hover:saturate-100
                  "
                />
              </div>

              {/* TAGLINE */}
              <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">
                {brand.tagline}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
