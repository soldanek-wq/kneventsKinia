"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LogoLockup } from "./Logo";
import { fadeUp } from "@/lib/motion";

export default function Hero() {
  return (
    <header id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <Image
        src="/images/hero.jpg"
        alt="A candlelit celebration table, styled for an evening event"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Layered overlay: a quiet vertical gradient for text legibility,
          not a flat dark veil — keeps the photography readable. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,15,15,0.35) 0%, rgba(15,15,15,0.15) 38%, rgba(15,15,15,0.65) 100%)",
        }}
      />

      <LogoLockup
        variant="on-dark"
        className="pointer-events-none absolute right-6 top-24 hidden w-64 opacity-[0.14] md:block lg:w-80"
      />

      <div className="relative z-10 mx-auto w-full max-w-8xl px-6 pb-20 pt-40 md:px-10 md:pb-28">
        <motion.p
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-gold-light"
        >
          Luxury Event Planning
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.12}
          variants={fadeUp}
          className="font-display mt-5 max-w-3xl text-4xl italic leading-[1.12] text-ivory sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Creating unforgettable celebrations.
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.26}
          variants={fadeUp}
          className="mt-8 flex flex-wrap gap-x-3 gap-y-1 text-sm font-light tracking-wide text-ivory/75 md:text-base"
        >
          <span>Luxury weddings.</span>
          <span aria-hidden className="text-gold-light/60">
            /
          </span>
          <span>Private celebrations.</span>
          <span aria-hidden className="text-gold-light/60">
            /
          </span>
          <span>Corporate events.</span>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.4}
          variants={fadeUp}
          className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="#contact"
            className="btn-solid-ivory px-8 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em]"
          >
            Book Consultation
          </a>
          <a
            href="#portfolio"
            className="btn-outline px-8 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em]"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        custom={0.6}
        variants={fadeUp}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-ivory/50">Scroll</span>
        <div className="scroll-cue" />
      </motion.div>
    </header>
  );
}
