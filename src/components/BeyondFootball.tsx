"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const placeholderBlocks = [
  {
    title: "Personal Story",
    description: "How she started, who inspired her, obstacles faced",
  },
  {
    title: "Family",
    description: "Only what she wants public",
  },
  {
    title: "Faith",
    description: "If she wants this represented",
  },
  {
    title: "Community & Causes",
    description: "Foundation, charity, mentorship, causes",
  },
  {
    title: "Personal Goals & Ambitions",
    description: "Off-pitch aspirations and dreams",
  },
  {
    title: "Commercial & Booking Inquiries",
    description: "Brand partnerships and event booking",
  },
];

export default function BeyondFootball() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="beyond" className="relative py-section section-padding">
      <div className="section-container" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Off the Pitch
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient mb-6">
            Beyond Football
          </h2>
          <div className="divider-line" />
        </motion.div>

        {/* Placeholder notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-10 border-l-2 border-accent/40"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-wider mb-2">
            ⚠ Placeholder Section
          </p>
          <p className="text-text-secondary text-sm leading-relaxed">
            This section&apos;s content must come directly from Christy. The layout shells below are
            ready to be filled once she provides the material. Do not publish generated
            copy.
          </p>
        </motion.div>

        {/* Placeholder blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {placeholderBlocks.map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="glass-card rounded-xl p-6 border border-dashed border-white/10 hover:border-primary/30 transition-colors"
            >
              <h3 className="font-display text-base font-semibold text-text-primary mb-2">
                {block.title}
              </h3>
              <p className="text-text-muted text-sm">{block.description}</p>
              <div className="mt-4 h-20 rounded-lg bg-white/[0.02] border border-dashed border-white/5 flex items-center justify-center">
                <p className="text-text-muted text-xs uppercase tracking-wider">
                  Content pending
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
