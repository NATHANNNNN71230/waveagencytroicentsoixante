import type { Metadata } from "next";
// Import CTAButton to provide a client-side link with tracking and styling
import CTAButton from "../_components/CTAButton";
export const metadata: Metadata = {
  title: "Notre processus • Wave Agency",
  description: "Un process clair en 5 étapes pour livrer vite: brief, conception, design, intégration, mise en ligne & suivi.",
};
export default function ProcessPage() {
  const steps = [
    { n: 1, t: "Brief & objectifs", d: "On clarifie le besoin, la cible et le résultat attendu. Scope, délais, budget." },
    { n: 2, t: "Conception & copy", d: "Arborescence, wireframes, messages clés. Focus SEO & conversion." },
    { n: 3, t: "Design & animations", d: "UI sur-mesure, micro-interactions (Framer), accessibilité." },
    { n: 4, t: "Intégration & QA", d: "Next.js, performance, responsive, tests, analytics & events." },
    { n: 5, t: "Mise en ligne & suivi", d: "Déploiement, Search Console, optimisations continues." },
  ];
  return (
    <main className="container py-16">
      {/* Use Poppins for headings to match the premium aesthetic */}
      <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white">Notre processus</h1>
      <p className="mt-3 max-w-2xl text-zinc-300">Méthode simple et efficace, orientée résultats. Transparence à chaque étape.</p>
      <div className="mt-10 grid gap-6">
        {steps.map(s => (
          <div key={s.n} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
            <div className="relative z-10 flex items-start gap-4">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-sm font-semibold text-white">{s.n}</div>
              <div><h3 className="text-white font-semibold">{s.t}</h3><p className="mt-1 text-sm text-zinc-300">{s.d}</p></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        {/* Use CTAButton so that the event handler is attached in a client component */}
        <CTAButton href="/contact" className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20">Discuter de votre projet</CTAButton>
      </div>
    </main>
  );
}
