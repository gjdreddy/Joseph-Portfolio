"use client";

import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { profileConfig } from "@/data/profile";
import { socialLinks } from "@/data/social-links";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#08090D] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/40 bg-[#171B3A] font-display text-sm font-bold tracking-wider">
                {profileConfig.identity.monogram}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-white">
                  {profileConfig.identity.name}
                </h3>
                <p className="text-xs text-[#3B82F6]">
                  19 Years in Technology, QA, Analytics &amp; AI Innovation
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              {profileConfig.identity.professionalTitle}
            </p>
            <div className="mt-6 flex flex-col gap-2 text-xs text-white/65">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" />
                {profileConfig.identity.location}
              </span>
              <a
                href={`mailto:${profileConfig.identity.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#3B82F6]"
              >
                <Mail className="h-3.5 w-3.5 text-[#3B82F6]" />
                {profileConfig.identity.email}
              </a>
              <a
                href={`tel:${profileConfig.identity.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#3B82F6]"
              >
                <Phone className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {profileConfig.identity.phone}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-[#3B82F6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                Connect
              </h4>
              <div className="mt-4 flex flex-wrap gap-2.5">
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
                    className="rounded-full border border-white/15 bg-[#171B3A]/60 px-4 py-2 text-xs font-medium text-white/80 transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]/20 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center md:justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171B3A]/70 px-4 py-2.5 text-xs font-semibold tracking-wider text-white transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {profileConfig.identity.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with Next.js • Three.js • Local Asset Architecture
          </p>
        </div>
      </div>
    </footer>
  );
}
