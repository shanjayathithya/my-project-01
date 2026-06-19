"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { ParticleField } from "@/components/ui/particle-field";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <ParticleField count={24} />
      <div className="ambient-lines pointer-events-none absolute inset-0 opacity-70" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex rounded-full border border-blueframe/30 bg-blueframe/10 px-4 py-2 text-sm uppercase tracking-[0.28em] text-blueframe"
          >
            Creative Design Studio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl font-display text-5xl font-semibold leading-[0.95] text-slate-950 sm:text-7xl"
          >
            BlueFrame Graphics
            <span className="text-gradient block pt-2">Design Beyond Dimensions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-700"
          >
            A premium creative company crafting brand systems, print collateral, packaging, invitations,
            video edits, and digital experiences with polished visuals and production-ready precision.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#request"
              className="group inline-flex items-center justify-center rounded-full bg-blueframe px-6 py-4 font-medium text-white transition hover:scale-[1.02] hover:shadow-glow"
            >
              Request a Design
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/90 px-6 py-4 font-medium text-slate-950 transition hover:border-blueframe/40 hover:bg-white"
            >
              <PlayCircle className="mr-2 h-4 w-4 text-blueframe" />
              View Portfolio
            </Link>
          </motion.div>
          <div className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              ["120+", "Projects shipped"],
              ["48h", "Average response"],
              ["360°", "Brand thinking"],
            ].map(([value, label]) => (
              <div key={label} className="glass-panel glow-ring rounded-3xl px-5 py-5">
                <div className="font-display text-3xl text-slate-950">{value}</div>
                <div className="mt-1 text-sm text-slate-700">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-slate-700">
            <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2">Brand systems</span>
            <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2">Print production</span>
            <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2">Video editing</span>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel glow-ring relative min-h-[520px] overflow-hidden rounded-[32px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85"
            alt="Professional design workspace with brand materials and digital editing tools"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/72 via-slate-950/10 to-white/10" />
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <div className="rounded-[24px] border border-white/20 bg-white/90 p-5 shadow-2xl backdrop-blur">
              <p className="text-sm uppercase tracking-[0.22em] text-blueframe">Production-ready visuals</p>
              <h2 className="mt-3 font-display text-2xl text-slate-950">
                Brand, print, social, and video assets built for real launch deadlines.
              </h2>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
