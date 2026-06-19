import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  copy,
  className,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="mb-4 text-sm uppercase tracking-[0.32em] text-blueframe">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-7 text-slate-700 sm:text-lg">{copy}</p>
    </div>
  );
}
