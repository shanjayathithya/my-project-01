"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/section-heading";

export function TestimonialsSection() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients value clear communication, polished visuals, and reliable delivery."
          copy="From event stationery to brand launches, each engagement is handled with practical direction and careful finishing."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="glass-panel rounded-[28px] p-6"
            >
              <p className="text-lg leading-8 text-slate-900">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-8">
                <div className="font-medium text-blueframe">{item.name}</div>
                <div className="text-sm text-slate-700">{item.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
