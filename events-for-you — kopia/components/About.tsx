"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import AtelierLabel from "./AtelierLabel";
import { scaleIn } from "@/lib/motion";

export default function About() {
  return (
    <section id="about" className="bg-ivory px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-8xl items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal variants={scaleIn} className="group relative order-2 lg:order-1 lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/about-kinga.jpg"
              alt="Kinga Nagiewicz, founder of Events Atelier"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <AtelierLabel text="Founder, Events Atelier" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden h-24 w-24 border border-gold/50 md:block" aria-hidden />
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-gold-dark">About</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display mt-5 text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
              A studio of one point of view.
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
              Kinga Nagiewicz has spent over a decade turning private milestones into fully
              considered events — from intimate garden ceremonies to five-hundred-guest galas.
              Trained in Florence and Paris before returning to build her own atelier, she takes
              on a small number of celebrations each year and personally oversees every one, from
              the first sketch to the final toast.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="font-display mt-6 max-w-xl text-xl italic leading-snug text-ink/90 md:text-2xl">
              &ldquo;The result is never a template. It&rsquo;s a celebration built entirely
              around the people it&rsquo;s for.&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
