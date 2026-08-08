"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { timeline } from "@/data/player";

function TimelineCard({
  entry,
  index,
}: {
  entry: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-start gap-8 md:gap-0 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`w-full md:w-[45%] ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}
      >
        <div
          className={`glass-card rounded-2xl p-6 md:p-8 ${
            entry.highlight ? "border-primary/30 shadow-[0_0_30px_rgba(10,110,58,0.1)]" : ""
          }`}
        >
          <span
            className={`inline-block text-xs font-medium uppercase tracking-[0.2em] mb-3 ${
              entry.highlight ? "text-accent" : "text-primary-light"
            }`}
          >
            {entry.year}
          </span>
          <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary mb-3">
            {entry.title}
          </h3>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            {entry.description}
          </p>
          {entry.quote && (
            <blockquote className="mt-4 pl-4 border-l-2 border-primary/50 italic text-text-secondary text-sm leading-relaxed">
              {entry.quote}
            </blockquote>
          )}
          {entry.image && (
            <div className="mt-4 rounded-xl overflow-hidden relative aspect-video">
              <Image
                src={entry.image}
                alt={entry.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Center dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3 }}
          className={entry.highlight ? "timeline-dot-highlight" : "timeline-dot"}
        />
      </div>

      {/* Spacer for the other side */}
      <div className="hidden md:block md:w-[45%]" />
    </div>
  );
}

export default function Journey() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="journey" className="relative py-section section-padding overflow-hidden">
      {/* Section header */}
      <div className="section-container mb-16 md:mb-24">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            The Road So Far
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient mb-6">
            My Journey
          </h2>
          <div className="divider-line" />
        </motion.div>
      </div>

      {/* Timeline */}
      <div className="section-container relative">
        {/* Vertical line */}
        <div className="timeline-line hidden md:block" />

        <div className="space-y-12 md:space-y-16">
          {timeline.map((entry, i) => (
            <TimelineCard key={entry.year + entry.title} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
