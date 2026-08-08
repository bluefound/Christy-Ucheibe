"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { socialLinks } from "@/data/player";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Lightweight API simulation / handler
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-section section-padding">
      <div className="section-container" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-primary-light text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Get in Touch
          </p>
          <h2 className="font-display text-section-title font-bold text-gradient mb-6">
            Contact & Booking
          </h2>
          <div className="divider-line" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-2xl p-8 md:p-10"
          >
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-6">
              Send a Message
            </h3>

            {submitted ? (
              <div className="bg-primary/20 border border-primary/40 rounded-xl p-6 text-center">
                <p className="text-lg font-semibold text-primary-light mb-2">Thank you!</p>
                <p className="text-text-secondary text-sm">
                  Your message has been received. We will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Name / Organization
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-surface-elevated border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-primary transition-colors text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-surface-elevated border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-primary transition-colors text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry" className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiry"
                    className="w-full bg-surface-elevated border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-primary transition-colors text-sm"
                  >
                    <option>Commercial / Sponsorship</option>
                    <option>Media / Interview</option>
                    <option>Appearance / Booking</option>
                    <option>General Support</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-wider text-text-muted mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full bg-surface-elevated border border-white/10 rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-primary transition-colors text-sm resize-none"
                    placeholder="Provide details about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-light text-white font-medium py-4 rounded-xl transition-colors text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  {loading ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Socials & Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col justify-between space-y-8"
          >
            <div className="glass-card rounded-2xl p-8 md:p-10">
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
                Connect Directly
              </h3>
              <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8">
                For press inquiries, brand engagements, and general fan communication, follow Christy on official social channels.
              </p>

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-hover rounded-xl p-5 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                    📸
                  </div>
                  <div>
                    <p className="font-display font-semibold text-text-primary">Instagram</p>
                    <p className="text-xs text-text-muted">{socialLinks.instagramHandle}</p>
                  </div>
                </div>
                <span className="text-xs uppercase tracking-wider text-primary-light group-hover:translate-x-1 transition-transform">
                  Follow →
                </span>
              </a>
            </div>

            {/* Management info card */}
            <div className="glass-card rounded-2xl p-8 border-l-2 border-primary">
              <h4 className="font-display text-lg font-semibold text-text-primary mb-2">
                Management & Representation
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                For contract, transfer, and official representation matters, inquiries will be routed to Christy&apos;s management team.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
