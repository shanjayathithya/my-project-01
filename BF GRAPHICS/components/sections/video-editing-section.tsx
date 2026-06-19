"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Captions, Clapperboard, Film, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const videoFeatures = [
  {
    icon: Film,
    title: "Short-form edits",
    copy: "Reels, shorts, launch teasers, and social-ready cuts with tight pacing.",
  },
  {
    icon: Captions,
    title: "Captions & formatting",
    copy: "Readable captions, platform sizing, hooks, thumbnails, and export variants.",
  },
  {
    icon: Sparkles,
    title: "Brand polish",
    copy: "Color, music, transitions, logo moments, and campaign consistency.",
  },
];

export function VideoEditingSection() {
  return (
    <section id="video-editing" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative min-h-[460px] overflow-hidden rounded-[32px] border border-slate-200 bg-slate-950 shadow-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=85"
            alt="Professional video editing timeline on a production monitor"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 48vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/78 via-slate-950/12 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-[24px] border border-white/20 bg-white/92 p-5 shadow-xl backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blueframe text-white">
                <Clapperboard className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-blueframe">Video Editing</p>
                <h3 className="font-display text-xl text-slate-950">Campaign-ready edits for every screen.</h3>
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="Motion & Video"
            title="Video editing for brands, events, creators, and product launches."
            copy="Turn raw clips into sharp, platform-ready videos with clean pacing, strong visual rhythm, and professional finishing."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {videoFeatures.map((feature) => (
              <div key={feature.title} className="glass-panel rounded-[24px] p-5">
                <feature.icon className="h-5 w-5 text-blueframe" />
                <h3 className="mt-4 font-display text-lg text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{feature.copy}</p>
              </div>
            ))}
          </div>
          <Link
            href="#request"
            className="mt-8 inline-flex rounded-full bg-blueframe px-6 py-3 font-medium text-white transition hover:shadow-glow"
          >
            Request video editing
          </Link>
        </div>
      </div>
    </section>
  );
}
