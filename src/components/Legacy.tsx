"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { heroStats } from "@/data/player";

export default function Legacy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="legacy"
      className="relative py-section section-padding bg-surface-elevated overflow-hidden"
    >
      <div className="section-container" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            The Story Continues
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient mb-6">
            Legacy & Future
          </h2>
          <div className="divider-line" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-6">
              A Golden Chapter at Benfica. A Limitless Horizon Ahead.
            </h3>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6">
              In June 2026, Christy Ucheibe completed an unforgettable chapter with SL Benfica. Over six remarkable years in Lisbon, she established herself as a cornerstone of the club&apos;s domestic dominance and European ambitions.
            </p>
            <p className="text-text-secondary text-base leading-relaxed mb-8">
              Now, backed by continental glory with Nigeria and proven excellence in the UEFA Women&apos;s Champions League, Christy stands on the threshold of her next chapter.
            </p>

            {/* Stat recap linked back to Hero */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div>
                <p className="font-display text-3xl font-bold text-primary-light">179</p>
                <p className="text-xs uppercase tracking-wider text-text-muted mt-1">Benfica Appearances</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-accent">15</p>
                <p className="text-xs uppercase tracking-wider text-text-muted mt-1">Major Trophies</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/benfica-ucl-action.jpeg"
                alt="Christy Ucheibe in UEFA Champions League action"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-card rounded-xl p-6">
                  <p className="text-xs uppercase tracking-widest text-accent mb-2">Next Chapter</p>
                  <p className="text-sm text-text-secondary italic">
                    [PLACEHOLDER — confirm next club/plans with Christy before launch]
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
