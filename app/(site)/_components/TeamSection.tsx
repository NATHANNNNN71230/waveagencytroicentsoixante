"use client";

import TeamCard from "./TeamCard";

/**
 * Section presenting the team with profile cards. Names and roles
 * can be adjusted in the array below. Images should be placed in
 * the public/team directory and referenced by their filenames.
 */
export default function TeamSection() {
  const team = [
    {
      name: "Nathan",
      role: "CEO & Dev Web / IA",
      img: "/team/nathan.png",
    },
    {
      name: "Yassin",
      role: "Expert Marketing & Graphisme",
      img: "/team/yassin.png",
    },
    {
      name: "Ghais",
      role: "Responsable production visuelle / DA",
      img: "/team/ghais.png",
    },
    {
      name: "Tyno",
      role: "Photographe & Vidéaste",
      img: "/team/tyno.png",
    },
    {
      name: "Gérard",
      role: "Directeur artistique & graphiste",
      img: "/team/gerard.png",
    },
  ];

  return (
    <section className="container py-20">
      <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
        <span className="italic">Notre</span> équipe
      </h2>
      <p className="mx-auto mb-12 max-w-2xl text-center text-sm md:text-base text-zinc-300 italic">
        Des talents passionnés pour couvrir l’ensemble de vos besoins : création digitale, marketing, design, production et accompagnement technique.
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {team.map((member) => (
          <TeamCard key={member.name} name={member.name} role={member.role} img={member.img} />
        ))}
      </div>
    </section>
  );
}