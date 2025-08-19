"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Laptop, PenTool, Megaphone, Camera } from "lucide-react";
export function ServiceCard({
  title,
  description,
  href,
  iconIndex,
}: {
  title: string;
  description: string;
  href: string;
  iconIndex?: number;
}) {
  // Lookup table for icons.  Only use primitive values here so that
  // functions are not passed from server to this client component.
  const icons = [Laptop, PenTool, Megaphone, Camera];
  const Icon = iconIndex !== undefined ? icons[iconIndex] ?? Laptop : Laptop;
  return (
    <motion.a
      whileHover={{ y: -4 }}
      href={href}
      className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
    >
      {/* Radial gradients on hover to create depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 0%, rgba(124,62,255,.25), transparent 60%), radial-gradient(80% 60% at 120% 120%, rgba(255,255,255,.06), transparent 70%)",
        }}
      />
      <div className="relative z-10 flex items-start gap-4">
        {Icon && (
          <div className="flex-shrink-0 h-8 w-8 rounded-lg flex items-center justify-center bg-brand-500/10 text-brand-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{description}</p>
        </div>
        <ArrowUpRight className="size-5 text-white/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
      </div>
    </motion.a>
  );
}
