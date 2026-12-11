"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/projects";

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);

  // Subtle mouse-tracking parallax for the cutout portrait and typography
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Portrait shifts gently toward cursor; giant text shifts slightly opposite for 3D depth
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const textX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);

  // Scroll-linked parallax as user scrolls down into About Me
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scrollTitleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section className="relative">
      {/* 1. DEEP CRIMSON EDITORIAL STAGE */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden bg-gradient-to-b from-accent to-accent-dark pt-10 pb-12 text-[#F8F6F1] sm:pt-14 sm:pb-16"
      >
        {/* Subtle Animated Radial Glow Behind Subject */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(255,255,255,0.13),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-5xl px-6">
          {/* Top Metadata Line */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[11px] uppercase tracking-widest text-white/75"
          >
            <span>VOL. 2026 — {SITE_CONFIG.role}</span>
            <span>{SITE_CONFIG.location}</span>
          </motion.div>

          {/* Centerpiece: Script + Giant Display Headline + Floating Cutout Portrait */}
          <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center pt-2 text-center">
            {/* Editorial Registration Crosshair — Top Right */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 0.55, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pointer-events-none absolute top-4 right-2 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-white/70 sm:flex"
            >
              <span className="text-base leading-none">+</span>
              <span>EDITION 2026</span>
            </motion.div>

            {/* Editorial Registration Crosshair — Bottom Left */}
            <motion.span
              aria-hidden="true"
              animate={{ rotate: [0, 90, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute bottom-16 left-4 hidden font-mono text-lg text-white/35 sm:block"
            >
              +
            </motion.span>

            {/* Overlapping Cursive Script aligned over "POR" */}
            <motion.span
              initial={{ opacity: 0, y: 18, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 -mb-4 self-start pl-[4%] font-script text-5xl text-[#F8F6F1] drop-shadow-md sm:-mb-7 sm:pl-[6%] sm:text-7xl md:text-8xl"
            >
              My
            </motion.span>

            {/* Giant Condensed Display Word with Inverse Parallax */}
            <motion.h1
              style={{ x: textX, scale: scrollTitleScale }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 select-none font-display text-[20vw] leading-[0.84] tracking-tight text-[#F8F6F1] uppercase sm:text-[150px] md:text-[188px]"
            >
              PORTFOLIO
            </motion.h1>

            {/* Borderless Transparent Cutout Portrait with Mouse + Scroll Parallax & Idle Float */}
            <motion.div
              style={{ x: portraitX, y: portraitY }}
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none relative z-20 -mt-20 h-[270px] w-[260px] sm:-mt-32 sm:h-[360px] sm:w-[340px] md:-mt-40 md:h-[420px] md:w-[400px]"
            >
              <motion.div
                style={{ y: scrollPortraitY }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-full"
              >
                <Image
                  src="/images/profile.png"
                  alt={`Portrait of ${SITE_CONFIG.name}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 260px, (max-width: 768px) 340px, 400px"
                  className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Floating Glass Action Dock */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 mx-auto flex max-w-2xl flex-col items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/25 px-5 py-3.5 text-center font-mono text-xs text-white/85 backdrop-blur-md sm:flex-row sm:text-left"
          >
            <span className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#F8F6F1]" />
              APIs, Databases & Distributed Systems
            </span>
            <div className="flex items-center gap-3">
              <Link
                href="#work"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#F8F6F1] px-5 py-2 text-xs font-medium text-accent-dark transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 active:scale-[0.98]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inquire</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. EDITORIAL "ABOUT ME" ASYMMETRIC SPLIT */}
      <div className="border-b border-border bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
            {/* Left Column: Giant "ABOUT ME" + Overlapping Secondary Portrait */}
            <div className="relative md:col-span-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-6xl leading-[0.88] tracking-tight text-accent uppercase sm:text-7xl md:text-8xl"
              >
                ABOUT
                <br />
                ME
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 24, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -6, rotate: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 -mt-10 ml-12 aspect-[4/5] w-56 overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-lg sm:-mt-14 sm:ml-20 sm:w-64"
              >
                <Image
                  src="/images/profile.png"
                  alt={`${SITE_CONFIG.name} portrait`}
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-cover object-[35%_bottom] transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            </div>

            {/* Right Column: Script Signature + Condensed Name + Bio & Capabilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-6"
            >
              <span className="block font-script text-3xl text-accent sm:text-4xl">
                {SITE_CONFIG.role}
              </span>
              <h3 className="-mt-1 font-display text-4xl tracking-tight text-text-primary uppercase sm:text-5xl">
                {SITE_CONFIG.name}
              </h3>

              <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
                I architect and build resilient server-side applications, high-throughput
                APIs, and scalable database schemas—ensuring data integrity, low latency,
                and rock-solid reliability under production workloads.
              </p>

              <div className="mt-6 border-t border-border pt-5">
                <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  Core Capabilities
                </span>
                <ul className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs text-text-primary">
                  {[
                    "REST & GraphQL APIs",
                    "Node.js & TypeScript",
                    "PostgreSQL & Redis",
                    "Auth, Security & CI/CD",
                  ].map((skill, idx) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.15 + idx * 0.06 }}
                      className="flex items-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  href="/profile"
                  className="group inline-flex items-center gap-2 border-b border-accent pb-1 font-mono text-xs font-medium uppercase tracking-wider text-accent transition-opacity hover:opacity-75"
                >
                  <span>Read Full Profile & Timeline</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}