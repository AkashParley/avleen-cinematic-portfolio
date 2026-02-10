"use client";

import { motion } from "framer-motion";

export default function ContactFooter() {
  return (
    <section id="contact" className="bg-black text-white">

      {/* CINEMATIC DIVIDER */}
    

      {/* CONTACT */}
      <div className="section-tight">
        <div className="section-inner">

          {/* LABEL */}
          <motion.p
            className="section-label mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Contact
          </motion.p>

          {/* HEADING */}
          <motion.h2
            className="heading max-w-3xl mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Let’s create something
            <br />
            meaningful together.
          </motion.h2>

          {/* CONTACT GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-14 max-w-4xl">

            {/* EMAIL */}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-3">
                Email
              </p>
              <a
                href="mailto:dhanjalavleen@gmail.com"
                className="text-lg hover:text-[#c6a15b] transition"
              >
                dhanajalavleen@gmail.com
              </a>
            </div>

            {/* PHONE */}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-3">
                Phone
              </p>
              <a
                href="tel:+918279881688"
                className="text-lg hover:text-[#c6a15b] transition"
              >
                +91 82798 81688
              </a>
            </div>

            {/* INSTAGRAM */}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-3">
                Instagram
              </p>
              <a
                href="https://www.instagram.com/avleen_dhanjal_official_/"
                target="_blank"
                className="text-lg hover:text-[#c6a15b] transition"
              >
                @avleen_dhanjal
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-8 py-3 flex flex-col md:flex-row justify-between items-center gap-2">

          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Avleen Singh
          </p>

          <p className="text-sm text-zinc-500 tracking-wide">
            Cinematic Filmmaker · Visual Storytelling
          </p>

        </div>
      </footer>
    </section>
  );
}
