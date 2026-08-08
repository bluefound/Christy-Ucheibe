"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { playerProfile } from "@/data/player";

export default function Player() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="player" className="relative py-section section-padding bg-surface-elevated">
      <div className="section-container" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Profile
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient mb-6">
            The Player
          </h2>
          <div className="divider-line" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="/images/benfica-dribble.jpeg"
                alt="Christy Ucheibe in action for SL Benfica"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-6 -right-4 md:right-6 glass-card rounded-2xl p-5 md:p-6"
            >
              <p className="text-4xl md:text-5xl font-display font-bold text-gradient-gold">
                #{playerProfile.shirtNumber}
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-text-muted mt-1">
                WAFCON 2025
              </p>
            </motion.div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {/* Key stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { label: "Position", value: "DM / CB" },
                { label: "Foot", value: playerProfile.preferredFoot },
                { label: "Height", value: playerProfile.height },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <p className="text-lg md:text-xl font-display font-bold text-text-primary">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-[0.1em] text-text-muted mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Full position */}
            <p className="text-text-secondary mb-8 text-sm md:text-base leading-relaxed">
              <span className="text-text-primary font-medium">Position:</span>{" "}
              {playerProfile.position}
            </p>

            {/* Strengths */}
            <h3 className="font-display text-lg font-semibold text-text-primary mb-4">
              Strengths
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {playerProfile.strengths.map((strength) => (
                <span
                  key={strength}
                  className="px-4 py-2 rounded-full text-xs font-medium uppercase tracking-[0.1em] bg-primary/10 text-primary-light border border-primary/20 hover:bg-primary/20 transition-colors"
                >
                  {strength}
                </span>
              ))}
            </div>

            {/* Style note */}
            <div className="glass-card rounded-xl p-5 border-l-2 border-primary/50">
              <p className="text-text-secondary text-sm leading-relaxed italic">
                {playerProfile.styleNote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
