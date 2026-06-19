"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProcessSection() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Process"
          title="Structured delivery without losing the creative edge."
          copy="Every project moves through a clear path from brief to delivery, keeping revisions focused and final files organized."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-4">
          {timeline.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass-panel rounded-[28px] p-6"
            >
              <div className="text-sm uppercase tracking-[0.24em] text-blueframe">0{index + 1}</div>
              <h3 className="mt-5 font-display text-2xl text-slate-950">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-700">{item.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
