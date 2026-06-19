"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { portfolio } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";

const categories = ["All", "T-Shirts", "Invitations", "Business Cards", "Branding", "Social Media Designs", "Video Editing"] as const;

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredPortfolio = useMemo(
    () =>
      activeCategory === "All"
        ? portfolio
        : portfolio.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  function openItem(index: number) {
    setActiveIndex(index);
    setActiveImageIndex(0);
  }

  const activeItem = activeIndex !== null ? filteredPortfolio[activeIndex] : null;

  return (
    <section id="portfolio" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected work across brand identity, print, social campaigns, and video."
            copy="Browse polished project examples by deliverable type, then open each piece for a closer look at the creative direction."
          />
          <p className="max-w-md text-sm leading-7 text-slate-700">
            Filter by deliverable type and review examples of how the visual system adapts across launch assets, print pieces, and motion content.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                category === activeCategory
                  ? "bg-blueframe text-slate-950"
                  : "border border-slate-200 bg-white/85 text-slate-800 hover:border-blueframe/40 hover:bg-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredPortfolio.map((item, index) => (
            <motion.button
              key={`${item.title}-${item.category}`}
              type="button"
              onClick={() => openItem(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="glass-panel group relative overflow-hidden rounded-[30px] text-left"
            >
              <div className="relative h-[380px]">
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blueframe/20 via-transparent to-blueframe-purple/20 opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-sky-200">{item.category}</p>
                    <h3 className="mt-3 font-display text-2xl text-white">{item.title}</h3>
                  </div>
                  <div className="rounded-full border border-white/15 bg-white/5 p-3">
                    <Maximize2 className="h-4 w-4 text-white" />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-7 text-white/90">{item.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-6xl overflow-hidden rounded-[34px] border border-white/10 bg-slate-950">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-5 top-5 z-20 rounded-full border border-white/10 bg-slate-950/70 p-2 text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="grid min-h-[70vh] lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative min-h-[420px]">
                <Image
                  src={activeItem.images[activeImageIndex]}
                  alt={activeItem.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                {activeItem.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((value) =>
                          value === 0 ? activeItem.images.length - 1 : value - 1,
                        )
                      }
                      className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/60 p-3 text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex((value) =>
                          value === activeItem.images.length - 1 ? 0 : value + 1,
                        )
                      }
                      className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/60 p-3 text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
              <div className="border-l border-white/10 bg-slate-950 p-8">
                <p className="text-sm uppercase tracking-[0.22em] text-blueframe">{activeItem.category}</p>
                <h3 className="mt-4 font-display text-4xl text-white">{activeItem.title}</h3>
                <p className="mt-4 text-sm uppercase tracking-[0.18em] text-slate-500">{activeItem.year}</p>
                <p className="mt-6 text-base leading-8 text-slate-300">{activeItem.description}</p>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {activeItem.images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`relative h-24 overflow-hidden rounded-2xl border ${
                        index === activeImageIndex ? "border-blueframe" : "border-white/10"
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${activeItem.title} preview ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
