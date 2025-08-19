"use client";

import Image from "next/image";
import TiltedCard from "@/components/ui/TiltedCard";

/**
 * A simple profile card for team members. Displays an avatar, name and role.
 * The card uses a subtle glassmorphism effect and centers its content.
 */
export default function TeamCard({
  name,
  role,
  img,
}: {
  name: string;
  role: string;
  img: string;
}) {
  return (
    <TiltedCard className="flex flex-col items-center text-center">
      {/* Avatar */}
      <div className="relative h-32 w-32 overflow-hidden rounded-full ring-2 ring-white/10">
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      {/* Name */}
      <h3 className="mt-4 text-lg font-bold text-white font-playfair">{name}</h3>
      {/* Role */}
      <p className="mt-1 text-sm text-zinc-300 italic">{role}</p>
    </TiltedCard>
  );
}