"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-48 min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/images/avleen portolio.jpg"
        alt="Avleen Singh cinematic portrait"
        fill
        priority
        className="object-cover opacity-60 pointer-events-none"
      />

      {/* Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black z-10" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center md:items-start md:text-left">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-300">
          Portfolio
        </p>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl text-white">
          Visual stories
          <span className="block text-zinc-400">
            crafted for modern brands.
          </span>
        </h1>

        <p className="max-w-xl text-sm text-zinc-300 md:text-base">
          Cinematic reels, fashion campaigns, and narrative shorts that feel as
          polished as they look.
        </p>
      </div>
    </section>
  );
}
