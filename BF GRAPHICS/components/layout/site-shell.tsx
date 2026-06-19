"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBackoffice = pathname.startsWith("/backoffice") || pathname.startsWith("/admin");

  return (
    <div className="relative overflow-hidden">
      {!isBackoffice ? <div className="pointer-events-none absolute inset-0 section-grid opacity-[0.05]" /> : null}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel flex items-center gap-3 rounded-full px-4 py-3"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-blueframe shadow-[0_0_16px_4px_rgba(77,178,255,0.25)]" />
            <Link href={isBackoffice ? "/backoffice" : "/"} className="font-display text-sm uppercase tracking-[0.24em] text-slate-900">
              {isBackoffice ? "BlueFrame Backoffice" : "BlueFrame Graphics"}
            </Link>
          </motion.div>
          {isBackoffice ? (
            <div className="glass-panel hidden items-center gap-6 rounded-full px-5 py-3 text-sm text-slate-700 md:flex">
              <span>Operations Panel</span>
              <Link href="/">Public website</Link>
            </div>
          ) : (
            <div className="glass-panel hidden items-center gap-6 rounded-full px-5 py-3 text-sm text-slate-700 md:flex">
              <Link href="#services">Services</Link>
              <Link href="#video-editing">Video Editing</Link>
              <Link href="#portfolio">Portfolio</Link>
              <Link href="#request">Request</Link>
            </div>
          )}
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
