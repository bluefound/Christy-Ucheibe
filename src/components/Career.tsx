"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { careerClubs, championsLeagueSeasons } from "@/data/player";

function ClubCard({
  club,
  index,
}: {
  club: (typeof careerClubs)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass-card-hover rounded-2xl overflow-hidden group"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={club.image}
          alt={`Christy Ucheibe at ${club.club}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent" />

        {/* Badge */}
        {club.shirtNumber > 0 && (
          <div className="absolute top-4 right-4 glass-card rounded-lg px-3 py-1.5">
            <span className="text-sm font-display font-bold text-text-primary">
              #{club.shirtNumber}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary">
              {club.club}
            </h3>
            <p className="text-text-muted text-sm mt-1">
              {club.league} · {club.country}
            </p>
          </div>
        </div>

        <p className="text-primary-light text-sm font-medium mb-4">{club.period}</p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-display font-bold text-text-primary">
              {club.appearances}
            </p>
            <p className="text-xs uppercase tracking-[0.1em] text-text-muted mt-0.5">
              Apps
            </p>
          </div>
          <div className="bg-surface/50 rounded-lg p-3 text-center">
            <p className="text-2xl font-display font-bold text-text-primary">
              {club.goals}
            </p>
            <p className="text-xs uppercase tracking-[0.1em] text-text-muted mt-0.5">
              Goals
            </p>
          </div>
        </div>

        {club.confirmNote && (
          <p className="mt-4 text-xs text-accent/70 italic">{club.confirmNote}</p>
        )}
      </div>
    </motion.div>
  );
}

export default function Career() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="career" className="relative py-section section-padding">
      <div className="section-container" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Club by Club
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient mb-6">
            Career
          </h2>
          <div className="divider-line" />
        </motion.div>

        {/* Club Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {careerClubs.map((club, i) => (
            <ClubCard key={club.club} club={club} index={i} />
          ))}
        </div>

        {/* Champions League */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card rounded-2xl p-8 md:p-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <h3 className="font-display text-xl md:text-2xl font-semibold text-text-primary">
              UEFA Women&apos;s Champions League
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {championsLeagueSeasons.map((season) => (
              <div
                key={season.season}
                className="bg-surface/50 rounded-xl p-4 text-center hover:bg-surface-hover transition-colors"
              >
                <p className="text-primary-light text-sm font-medium mb-2">
                  {season.season}
                </p>
                <p className="text-lg font-display font-bold text-text-primary">
                  {season.appearances}
                </p>
                <p className="text-xs text-text-muted uppercase tracking-wider">
                  Apps
                </p>
                {season.starts !== "—" && (
                  <>
                    <p className="text-lg font-display font-bold text-text-primary mt-2">
                      {season.starts}
                    </p>
                    <p className="text-xs text-text-muted uppercase tracking-wider">
                      Starts
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
