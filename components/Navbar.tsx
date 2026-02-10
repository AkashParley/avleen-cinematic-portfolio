"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* BRAND */}
      <div
        className={`
          fixed top-5 left-6 z-[60]
          transition-all duration-500 ease-out
          ${scrolled ? "opacity-70 scale-[0.96]" : "opacity-100 scale-100"}
        `}
      >
        <div className="text-white text-sm font-medium">
          Avleen Singh
        </div>
        <div className="text-[10px] tracking-[0.32em] text-gray-400 uppercase">
          Cinematic Portfolio
        </div>
      </div>

      {/* NAVBAR */}
      <nav
        className={`
          fixed top-5 left-1/2 -translate-x-1/2 z-[999]
          transition-all duration-500 ease-out
          rounded-full
          border
          ${
            scrolled
              ? "bg-black/85 backdrop-blur-lg border-white/20"
              : "bg-black/70 backdrop-blur-md border-white/15"
          }
        `}
      >
        <ul
          className="
            flex items-center
            gap-5 md:gap-10
            px-6 md:px-12
            py-2.5 md:py-3
          "
        >
          {navItems.map((item, index) => (
            <li key={item.label} className="flex items-center">
              <a
                href={item.href}
                className="
                  text-[11px] md:text-sm
                  font-medium
                  uppercase
                  tracking-[0.22em]
                  text-white/90
                  hover:text-white
                  transition
                  whitespace-nowrap
                "
              >
                {item.label}
              </a>

              {index !== navItems.length - 1 && (
                <span className="mx-3 md:mx-6 text-white/20 text-xs">
                  |
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
