"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Reveal from "./Reveal";
import { reviews } from "@/lib/data";
import { staggerContainer, fadeUp } from "@/lib/motion";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-ivory px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-8xl">
        <div className="mx-auto max-w-xl text-center">
          <Reveal>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-gold-dark">Reviews</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-5 text-3xl leading-tight sm:text-4xl md:text-5xl">
              In their own words.
            </h2>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {reviews.map((review) => (
            <motion.div
              key={review.author}
              variants={fadeUp}
              className="border border-ink/10 bg-white p-8 md:p-10"
            >
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                ))}
              </div>
              <p className="font-display mt-6 text-lg italic leading-snug text-ink md:text-xl">
                &ldquo;{review.quote}&rdquo;
              </p>
              <p className="mt-6 text-xs uppercase tracking-[0.15em] text-ink/50">
                {review.author} — {review.context}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
