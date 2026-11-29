"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Target,
} from "lucide-react";
import { profileConfig } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { AboutOrbCanvas } from "@/components/three/AboutOrbCanvas";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function AboutPageContent() {
  const { identity, about } = profileConfig;
  const [imgError, setImgError] = useState(false);

  const skillGroups = [
    about.skillGroups.technical,
    about.skillGroups.aiCreative,
    about.skillGroups.dataAnalytics,
    about.skillGroups.leadership,
  ];

  return (
    <div className="bg-[#08090D] text-white">
      {/* 1. ABOUT ME HERO SECTION */}
      <section className="relative overflow-hidden bg-[#08090D] pt-32 pb-20 sm:pt-36 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-1/4 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#8B5CF6]/12 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/80 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#3B82F6]">
                  <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {about.aboutMe.heading}
                </span>

                <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {identity.name}
                </h1>

                <p className="mt-3 font-display text-lg font-medium text-[#3B82F6] sm:text-xl">
                  {identity.professionalTitle}
                </p>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-white/80 sm:text-lg">
                  {about.aboutMe.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    href={identity.resumeUrl}
                    download={identity.resumeFilename}
                    variant="primary"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </MagneticButton>

                  <MagneticButton href="#contact" variant="secondary">
                    <Mail className="h-4 w-4 text-[#8B5CF6]" />
                    <span>Contact Information</span>
                  </MagneticButton>
                </div>
              </motion.div>
            </div>

            {/* Right Portrait + Interactive 3D Orb Accent */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.15 }}
                className="relative mx-auto max-w-sm"
              >
                <div className="glass-dark relative overflow-hidden rounded-[2rem] p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[#171B3A]">
                    {!imgError ? (
                      <Image
                        src={identity.profileImage}
                        alt={identity.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 384px"
                        onError={() => setImgError(true)}
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#171B3A]">
                        <span className="font-display text-5xl font-bold text-white">
                          {identity.monogram}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/55 to-transparent p-5">
                      <p className="font-mono text-xs text-[#3B82F6]">
                        {identity.location}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        19 Years Industry Experience
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating 3D Geometric Lattice */}
                <div className="pointer-events-none absolute -right-10 -bottom-10 hidden h-36 w-36 sm:block">
                  <AboutOrbCanvas />
                </div>
              </motion.div>
            </div>
          </div>

          {/* 2. PROFESSIONAL SUMMARY */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mt-16 rounded-3xl border border-[#3B82F6]/25 bg-[#171B3A]/55 p-7 backdrop-blur-xl sm:p-10"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#3B82F6]">
              {about.professionalSummary.heading}
            </p>
            <p className="mt-3 text-lg leading-relaxed text-white/90 sm:text-xl">
              {about.professionalSummary.summary}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3 & 4. CAREER JOURNEY & WORK EXPERIENCE (PURE WHITE CONTRAST SECTION) */}
      <section className="bg-white py-24 text-[#08090D] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-12">
            {/* Career Journey Timeline */}
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Progression"
                title={about.careerJourney.heading}
                theme="light"
              />
              <div className="relative mt-10 space-y-7 border-l-2 border-[#3B82F6]/30 pl-7">
                {about.careerJourney.milestones.map((m, idx) => (
                  <motion.div
                    key={m.period + m.title}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="relative rounded-2xl border border-[#171B3A]/10 bg-white p-5 shadow-[0_12px_36px_-22px_rgba(23,27,58,0.2)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[35px] h-3.5 w-3.5 rounded-full border-2 border-[#3B82F6] bg-white"
                    />
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                      {m.period}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#08090D]">
                      {m.title}
                    </h3>
                    <p className="text-xs font-medium text-[#8B5CF6]">
                      {m.organization}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#171B3A]/75">
                      {m.summary}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Work Experience & Achievements */}
            <div className="space-y-12 lg:col-span-6">
              <div>
                <SectionHeader
                  eyebrow="Leadership"
                  title={about.workExperience.heading}
                  theme="light"
                />
                <div className="mt-10 space-y-6">
                  {about.workExperience.entries.map((exp) => (
                    <motion.div
                      key={exp.company + exp.role}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5 }}
                      className="rounded-3xl border border-[#171B3A]/12 bg-[#171B3A] p-7 text-white shadow-xl sm:p-8"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>{exp.period}</span>
                          </div>
                          <h3 className="mt-2 font-display text-2xl font-bold">
                            {exp.company} – {exp.role}
                          </h3>
                          <p className="mt-1 text-xs text-white/65">{exp.subtitle}</p>
                        </div>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {exp.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 5. PROFESSIONAL ACHIEVEMENTS */}
              <div className="rounded-3xl border border-[#171B3A]/10 bg-[#171B3A]/[0.03] p-7 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[#3B82F6]" />
                  <h3 className="font-display text-2xl font-bold text-[#08090D]">
                    {about.achievements.heading}
                  </h3>
                </div>

                <ul className="mt-5 space-y-3">
                  {about.achievements.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#171B3A]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#171B3A]/10 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#171B3A]/55">
                    Global Enterprise Brands Supported
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {about.achievements.globalBrands.map((brand) => (
                      <span
                        key={brand}
                        className="rounded-full border border-[#171B3A]/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171B3A]"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6, 7, 8, 9. SKILLS & EXPERTISE DOMAINS (NO FABRICATED PERCENTAGES) */}
      <section className="relative overflow-hidden bg-[#08090D] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Competency Matrix"
            title="Skills & Domain Expertise"
            subtitle="Structured capability areas across survey engineering, Generative AI, data analytics, and team leadership."
            theme="dark"
          />

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {skillGroups.map((group, groupIdx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: groupIdx * 0.08 }}
                className="rounded-3xl border border-white/10 bg-[#171B3A]/55 p-7 backdrop-blur-md sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#3B82F6]">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-white/45">
                    {group.items.length} Core Areas
                  </span>
                </div>

                {/* Animated Accent Bars without invented percentages */}
                <div className="mt-6 space-y-3">
                  {group.items.map((skill, idx) => (
                    <div key={skill} className="group">
                      <div className="flex items-center justify-between gap-3 py-1">
                        <span className="text-sm text-white/85 transition-colors group-hover:text-white">
                          {skill}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6] transition-transform group-hover:scale-150 group-hover:bg-[#8B5CF6]" />
                      </div>
                      <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/8">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.65,
                            delay: 0.04 * idx,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ transformOrigin: "left" }}
                          className="h-full w-full bg-gradient-to-r from-[#3B82F6]/60 via-[#8B5CF6]/50 to-transparent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10, 11, 12. EDUCATION, CERTIFICATIONS & TOOLS MATRIX (PURE WHITE) */}
      <section className="bg-white py-24 text-[#08090D] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Education + Certifications */}
            <div className="space-y-10 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#3B82F6]" />
                  <h2 className="font-display text-2xl font-bold text-[#08090D]">
                    {about.education.heading}
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {about.education.items.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl border border-[#171B3A]/12 bg-[#171B3A]/[0.03] p-5"
                    >
                      <h3 className="font-display text-lg font-bold text-[#08090D]">
                        {edu.degree}
                      </h3>
                      {edu.field && (
                        <p className="mt-1 text-sm text-[#171B3A]/70">{edu.field}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-[#8B5CF6]" />
                  <h2 className="font-display text-2xl font-bold text-[#08090D]">
                    {about.certifications.heading}
                  </h2>
                </div>
                <div className="mt-5 space-y-3">
                  {about.certifications.items.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-start gap-3 rounded-2xl border border-[#171B3A]/10 bg-white p-4 shadow-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <div>
                        <p className="font-semibold text-[#08090D]">{cert.title}</p>
                        {cert.issuer && (
                          <p className="text-xs text-[#171B3A]/60">{cert.issuer}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tools & Technologies Matrix */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-[#3B82F6]" />
                <h2 className="font-display text-2xl font-bold text-[#08090D]">
                  {about.toolsAndTechnologies.heading}
                </h2>
              </div>

              <div className="mt-5 overflow-hidden rounded-3xl border border-[#171B3A]/12 bg-white shadow-[0_18px_50px_-24px_rgba(23,27,58,0.16)]">
                <div className="divide-y divide-[#171B3A]/10">
                  {about.toolsAndTechnologies.rows.map((row) => (
                    <div
                      key={row.category}
                      className="grid gap-3 px-6 py-4 transition-colors hover:bg-[#171B3A]/[0.02] sm:grid-cols-12 sm:items-center"
                    >
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3B82F6] sm:col-span-4">
                        {row.category}
                      </div>
                      <div className="flex flex-wrap gap-2 sm:col-span-8">
                        {row.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#171B3A]/10 bg-[#171B3A]/[0.04] px-3 py-1 text-xs font-medium text-[#08090D]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13 & 14. VISION, GOALS & CONTACT INFORMATION */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#171B3A] py-24 text-white sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#3B82F6]/18 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Vision & Goals */}
            <div className="space-y-6 lg:col-span-7">
              <SectionHeader
                eyebrow="Looking Ahead"
                title={about.visionAndGoals.heading}
                theme="dark"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/12 bg-[#08090D]/60 p-6 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                    <Compass className="h-4 w-4" />
                    <span>Vision</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {about.visionAndGoals.vision}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/12 bg-[#08090D]/60 p-6 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8B5CF6]">
                    <Target className="h-4 w-4" />
                    <span>Goals</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {about.visionAndGoals.goal}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#3B82F6]/35 bg-[#08090D]/80 p-7 backdrop-blur-xl shadow-2xl sm:p-8">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#3B82F6]">
                  Contact Information
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {identity.name}
                </h3>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-white/80">
                    <MapPin className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                    <span>{identity.location}</span>
                  </div>
                  <a
                    href={`mailto:${identity.email}`}
                    className="flex items-center gap-3 text-white/85 transition-colors hover:text-[#3B82F6]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                    <span>{identity.email}</span>
                  </a>
                  <a
                    href={`tel:${identity.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 text-white/85 transition-colors hover:text-[#3B82F6]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
                    <span>{identity.phone}</span>
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="rounded-full border border-white/15 bg-[#171B3A]/80 px-3.5 py-1.5 text-xs font-medium text-white/80 transition-all hover:border-[#3B82F6] hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <div className="mt-6">
                  <MagneticButton
                    href={identity.resumeUrl}
                    download={identity.resumeFilename}
                    variant="primary"
                    className="w-full justify-center"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume PDF</span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
