"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { superFalcons, tournaments } from "@/data/player";

export default function SuperFalcons() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="superfalcons" className="relative py-section section-padding overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="section-container relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            National Team
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient-green mb-6">
            Super Falcons
          </h2>
          <div className="divider-line" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Image + caps */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-8">
              <Image
                src="/images/nigeria-black-duel.jpeg"
                alt="Christy Ucheibe in Nigeria black away kit"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-card rounded-xl p-5">
                  <p className="text-xs uppercase tracking-[0.15em] text-text-muted mb-1">
                    Senior Caps
                  </p>
                  <p className="text-sm text-accent italic">
                    {superFalcons.seniorCaps}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-4 text-center">
              <p className="text-text-secondary text-sm">{superFalcons.shirtNote}</p>
            </div>
          </motion.div>

          {/* Right — Tournaments */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="font-display text-xl font-semibold text-text-primary mb-8">
              Tournament Record
            </h3>

            <div className="space-y-3">
              {tournaments.map((t, i) => (
                <motion.div
                  key={t.year + t.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className={`glass-card-hover rounded-xl p-5 flex items-center justify-between ${
                    t.champion ? "border-accent/30 shadow-[0_0_20px_rgba(212,175,55,0.1)]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-display font-bold ${
                        t.champion ? "text-accent" : "text-primary-light"
                      }`}
                    >
                      {t.year}
                    </span>
                    <div>
                      <p className="text-text-primary font-medium text-sm md:text-base">
                        {t.name}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-medium px-3 py-1 rounded-full ${
                      t.champion
                        ? "bg-accent/20 text-accent"
                        : "bg-white/5 text-text-secondary"
                    }`}
                  >
                    {t.result}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Action image */}
            <div className="mt-8 relative aspect-video rounded-2xl overflow-hidden">
              <Image
                src="/images/nigeria-green-shooting.jpeg"
                alt="Christy Ucheibe shooting for Nigeria"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
