"use client";

import { ArrowRight } from "lucide-react";

/**
 * CTAButton renders a call-to-action link styled with a smooth gradient
 * and includes a right-arrow icon. It triggers a Plausible event on
 * click. Use this component in server pages to encapsulate the onClick
 * handler, as server components cannot attach event handlers directly.
 */
export default function CTAButton({ href, children, className }: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={() => (window as any).plausible?.("CTA_DemandeDevis")}
      className={
        "inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3 text-white shadow-md hover:brightness-110 transition " +
        (className ?? "")
      }
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </a>
  );
}