"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CTASection() {
  const { cta, identity } = profileConfig;

  return (
    <section className="relative overflow-hidden bg-[#08090D] py-24 text-white sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.16),rgba(139,92,246,0.08)_45%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-dark rounded-[2rem] px-6 py-14 sm:px-12 sm:py-20"
        >
          <span className="inline-block rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/12 px-4 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#3B82F6]">
            Collaborate &amp; Connect
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {cta.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {cta.subtext}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href={`mailto:${identity.email}`} variant="primary" external>
              <Mail className="h-4 w-4" />
              <span>{cta.buttonLabel}</span>
            </MagneticButton>
            <MagneticButton href="/about#contact" variant="secondary">
              <span>View Contact Details</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-8">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 transition-all hover:border-[#8B5CF6]/70 hover:bg-[#8B5CF6]/15 hover:text-white"
              >
                {link.label}: {link.handle}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
