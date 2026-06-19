"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useState } from "react";
import { services } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";

export function ServicesSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="Design services for print, brand, digital, packaging, and motion."
          copy="Choose focused creative support for one deliverable or build a complete visual system across every customer touchpoint."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.button
              key={service.title}
              type="button"
              onClick={() => setActive(index)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="glass-panel group relative min-h-[360px] overflow-hidden rounded-[30px] text-left"
            >
              <div className="relative h-full">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-45 transition duration-500 group-hover:opacity-65`} />
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                <h3 className="font-display text-2xl text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/90">{service.description}</p>
                <div className="mt-6 inline-flex items-center rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-medium text-white transition group-hover:border-white/40 group-hover:bg-white/20">
                  View details
                  <ArrowUpRight className="ml-2 h-4 w-4 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-[34px]"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-slate-950/55 p-2 text-white transition hover:border-white/40"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="grid gap-0 md:grid-cols-[1fr_0.95fr]">
              <div className="relative min-h-[340px]">
                <Image
                  src={services[active].image}
                  alt={services[active].title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className={`absolute inset-0 bg-gradient-to-tr ${services[active].accent} opacity-40`} />
              </div>
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.28em] text-blueframe">Service</p>
                <h3 className="mt-4 font-display text-3xl text-slate-950">{services[active].title}</h3>
                <p className="mt-5 text-base leading-8 text-slate-700">{services[active].details}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {services[active].tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#request"
                  className="mt-8 inline-flex rounded-full bg-blueframe px-6 py-3 font-medium text-white transition hover:shadow-glow"
                >
                  Start a request
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
