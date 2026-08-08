"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { honours, individualAwards, nationalHonour } from "@/data/player";

export default function Honours() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="honours"
      className="relative py-section section-padding bg-surface-elevated overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Trophy Cabinet
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient-gold mb-6">
            Honours
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto" />
        </motion.div>

        {/* Featured honour (WAFCON) */}
        {honours.filter((h) => h.featured).map((honour) => (
          <motion.div
            key={honour.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-12 md:mb-16"
          >
            <div className="glass-card rounded-3xl p-8 md:p-12 text-center border-accent/20 relative overflow-hidden trophy-shimmer">
              <span className="text-6xl md:text-8xl mb-4 block">{honour.emoji}</span>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-gradient-gold mb-2">
                {honour.title}
              </h3>
              <p className="text-text-secondary text-lg">{honour.detail}</p>
            </div>
          </motion.div>
        ))}

        {/* Other honours */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {honours
            .filter((h) => !h.featured)
            .map((honour, i) => (
              <motion.div
                key={honour.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card-hover rounded-xl p-6 flex items-start gap-4"
              >
                <span className="text-3xl flex-shrink-0">{honour.emoji}</span>
                <div>
                  <h4 className="font-display font-semibold text-text-primary text-base md:text-lg">
                    {honour.title}
                  </h4>
                  <p className="text-text-muted text-sm mt-1">{honour.detail}</p>
                  {honour.confirmNote && (
                    <p className="text-accent/60 text-xs italic mt-2">{honour.confirmNote}</p>
                  )}
                </div>
              </motion.div>
            ))}
        </div>

        {/* Individual awards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass-card rounded-2xl p-8 mb-8"
        >
          <h3 className="font-display text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="text-2xl">⭐</span> Individual Awards
          </h3>
          {individualAwards.map((award) => (
            <p key={award} className="text-text-secondary text-sm md:text-base leading-relaxed">
              {award}
            </p>
          ))}
        </motion.div>

        {/* National honour */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="glass-card rounded-2xl p-8 border-l-2 border-accent/30"
        >
          <h3 className="font-display text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
            <span className="text-2xl">🇳🇬</span> {nationalHonour.title}
          </h3>
          <p className="text-text-secondary text-sm">{nationalHonour.description}</p>
          <p className="text-accent/60 text-xs italic mt-2">{nationalHonour.confirmNote}</p>
        </motion.div>
      </div>
    </section>
  );
}
