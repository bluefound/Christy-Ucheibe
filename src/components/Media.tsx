"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { mediaImages } from "@/data/player";

type Tab = "benfica" | "nigeria";

export default function Media() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<Tab>("benfica");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = mediaImages[activeTab];

  return (
    <>
      <section
        id="media"
        className="relative py-section section-padding bg-surface-elevated"
      >
        <div className="section-container" ref={ref}>
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
              Gallery
            </p>
            <h2 className="font-display text-section-title font-bold text-gradient mb-6">
              Media
            </h2>
            <div className="divider-line" />
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center gap-2 mb-12"
          >
            {(["benfica", "nigeria"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full text-sm font-medium uppercase tracking-[0.1em] transition-all duration-300 ${
                  activeTab === tab
                    ? tab === "benfica"
                      ? "bg-benfica text-white shadow-[0_0_20px_rgba(226,6,19,0.3)]"
                      : "bg-primary text-white shadow-[0_0_20px_rgba(10,110,58,0.3)]"
                    : "bg-white/5 text-text-secondary hover:bg-white/10"
                }`}
                id={`media-tab-${tab}`}
              >
                {tab === "benfica" ? "🇵🇹 Benfica" : "🇳🇬 Nigeria"}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {images.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(img.src)}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white text-sm font-medium">{img.caption}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-8 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white text-2xl z-10"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
            id="lightbox-close"
          >
            ✕
          </button>
          <div className="relative w-full max-w-5xl aspect-[3/2]">
            <Image
              src={selectedImage}
              alt="Full size photo"
              fill
              className="object-contain"
              sizes="100vw"
              quality={95}
            />
          </div>
        </motion.div>
      )}
    </>
  );
}
