"use client";

import { useState } from "react";

const SUGGESTIONS = [
  { day: "Mercredi", date: "17 juin 2026", menu: "Menu du marché — entrée, plat, dessert" },
  { day: "Jeudi", date: "18 juin 2026", menu: "Menu du terroir — entrée, plat, fromage" },
  { day: "Vendredi", date: "19 juin 2026", menu: "Menu gastronomique — 5 services" },
  { day: "Samedi", date: "20 juin 2026", menu: "Menu dégustation — 7 services" },
];

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-black text-stone-300 min-h-screen font-[family-name:var(--font-sans)]">
      {/* HEADER — minimal, centered */}
      <header className="fixed top-0 inset-x-0 z-50 bg-black/95 backdrop-blur border-b border-amber-900/20">
        <nav className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="text-2xl tracking-[0.3em] uppercase text-amber-400 font-[family-name:var(--font-mono)] text-xs hidden sm:block">Menu · Réservation · Contact</a>
          <a href="#" className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold tracking-[0.4em] uppercase text-amber-500">Postkutsch</a>
          <div className="hidden sm:flex gap-6 text-xs tracking-[0.2em] uppercase text-stone-500 font-[family-name:var(--font-mono)]">
            <a href="#histoire" className="hover:text-amber-400 transition-colors">Histoire</a>
            <a href="#suggestions" className="hover:text-amber-400 transition-colors">Suggestions</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
          </div>
          <button className="sm:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            <div className="w-5 flex flex-col gap-1"><span className={`block h-px bg-amber-400 transition-all ${open ? "rotate-45 translate-y-1" : ""}`} /><span className={`block h-px bg-amber-400 transition-all ${open ? "opacity-0" : ""}`} /><span className={`block h-px bg-amber-400 transition-all ${open ? "-rotate-45 -translate-y-1" : ""}`} /></div>
          </button>
        </nav>
        {open && (
          <div className="sm:hidden bg-black border-t border-amber-900/20 px-6 py-6 flex flex-col gap-4 text-sm tracking-[0.2em] uppercase text-stone-500 font-[family-name:var(--font-mono)]">
            <a href="#histoire" onClick={() => setOpen(false)}>Histoire</a>
            <a href="#suggestions" onClick={() => setOpen(false)}>Suggestions</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          </div>
        )}
      </header>

      {/* HERO — full screen, centered */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <p className="text-amber-500/60 text-xs tracking-[0.5em] uppercase mb-8 font-[family-name:var(--font-mono)]">Esch-sur-Alzette · Luxembourg</p>
          <p className="text-5xl md:text-7xl font-bold tracking-[0.1em] uppercase text-amber-400 mb-4">Postkutsch</p>
          <div className="w-12 h-px bg-amber-600 mx-auto my-8" />
          <p className="text-xl md:text-2xl italic text-stone-400 mb-4 font-light">Gastronomie authentique depuis 1987</p>
          <p className="text-stone-500 text-sm mb-10 font-[family-name:var(--font-mono)]">Produits d'exception · Cuisine de saison · Chef Paul Chenal</p>
          <div className="flex gap-6 justify-center font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] uppercase">
            <a href="#suggestions" className="text-amber-400 hover:text-amber-300 transition-colors border-b border-amber-700 pb-1">Suggestions</a>
            <a href="tel:+352****5169" className="text-stone-400 hover:text-amber-400 transition-colors">Réserver</a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-4 h-6 border border-amber-700/30 rounded-full flex justify-center"><div className="w-0.5 h-1.5 bg-amber-600/50 rounded-full mt-1 animate-bounce" /></div>
        </div>
      </section>

      {/* BADGES */}
      <section className="py-8 border-y border-amber-900/10">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-mono)] text-amber-600/60">
          <span>🏆 #1 TripAdvisor Esch-sur-Alzette</span>
          <span>⭐ Gault&amp;Millau</span>
          <span>🍷 Carte des vins</span>
          <span>🧀 Fromagerie</span>
        </div>
      </section>

      {/* HISTOIRE */}
      <section id="histoire" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-amber-600/50 text-xs tracking-[0.4em] uppercase mb-6 font-[family-name:var(--font-mono)]">Notre maison</p>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-400 mb-10 tracking-wide">Une histoire de passion</h2>
          <div className="space-y-6 text-stone-400 leading-relaxed text-lg">
            <p>Fondé en <span className="text-amber-500">1987</span>, le Restaurant Postkutsch est une institution de la gastronomie à Esch-sur-Alzette.</p>
            <p>Repris en <span className="text-amber-500">1994</span> par <span className="text-amber-400 font-semibold">Claude Magnin</span>, l'établissement s'est installé en 1995 dans ses locaux actuels de la rue Xavier Brasseur, au cœur d'Esch.</p>
            <p>Aujourd'hui, le chef <span className="text-amber-400 font-semibold">Paul Chenal</span> perpétue cette tradition d'excellence, en proposant chaque semaine des menus de saison cuisinés à base de produits d'exception.</p>
          </div>
        </div>
      </section>

      {/* SUGGESTIONS */}
      <section id="suggestions" className="py-24 px-6 bg-[#0d0d0d]">
        <div className="max-w-3xl mx-auto">
          <p className="text-amber-600/50 text-xs tracking-[0.4em] uppercase mb-6 text-center font-[family-name:var(--font-mono)]">Cette semaine</p>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-400 mb-4 text-center tracking-wide">Nos suggestions</h2>
          <p className="text-stone-500 text-center mb-12 font-[family-name:var(--font-mono)] text-sm">Menus de saison par le chef Paul Chenal</p>
          <div className="space-y-1">
            {SUGGESTIONS.map((s) => (
              <div key={s.day} className="flex flex-col sm:flex-row sm:items-center justify-between py-5 px-6 border border-amber-900/10 hover:border-amber-700/30 transition-all rounded">
                <div className="flex items-center gap-4">
                  <span className="text-amber-500 font-bold text-sm tracking-[0.2em] uppercase w-24 font-[family-name:var(--font-mono)]">{s.day}</span>
                  <span className="text-stone-500 text-xs font-[family-name:var(--font-mono)]">{s.date}</span>
                </div>
                <span className="text-stone-300 italic mt-1 sm:mt-0">{s.menu}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-8 text-stone-600 text-xs font-[family-name:var(--font-mono)]">Déjeuner : mercredi–vendredi & dimanche · Dîner : mercredi–samedi</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-amber-600/50 text-xs tracking-[0.4em] uppercase mb-6 font-[family-name:var(--font-mono)]">Réserver</p>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-400 mb-12 tracking-wide">Nous contacter</h2>
          <div className="grid sm:grid-cols-3 gap-8 text-stone-400">
            <div>
              <p className="text-amber-500 text-xs tracking-[0.2em] uppercase mb-3 font-[family-name:var(--font-mono)]">Adresse</p>
              <p>8, Rue Xavier Brasseur<br />L‑4040 Esch‑sur‑Alzette</p>
            </div>
            <div>
              <p className="text-amber-500 text-xs tracking-[0.2em] uppercase mb-3 font-[family-name:var(--font-mono)]">Téléphone</p>
              <a href="tel:+352****5169" className="text-xl hover:text-amber-400 transition-colors">+352 54 51 69</a>
            </div>
            <div>
              <p className="text-amber-500 text-xs tracking-[0.2em] uppercase mb-3 font-[family-name:var(--font-mono)]">Email</p>
              <a href="mailto:postkutsch@pt.lu" className="hover:text-amber-400 transition-colors">postkutsch@pt.lu</a>
            </div>
          </div>
          <div className="mt-12">
            <a href="tel:+352****5169" className="inline-block border border-amber-600 text-amber-400 hover:bg-amber-950 px-10 py-4 text-sm tracking-[0.3em] uppercase transition-colors font-[family-name:var(--font-mono)]">Réserver une table</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-amber-900/10 py-16 px-6 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center space-y-6 text-stone-500 text-xs font-[family-name:var(--font-mono)] tracking-[0.15em]">
          <p className="text-amber-500/70 text-xl font-bold tracking-[0.4em] uppercase">Postkutsch</p>
          <p>8, rue Xavier Brasseur · L‑4040 Esch‑sur‑Alzette · Luxembourg</p>
          <div className="flex justify-center gap-6">
            <a href="tel:+352****5169" className="hover:text-amber-400 transition-colors">+352 54 51 69</a>
            <span className="text-amber-900">·</span>
            <a href="mailto:postkutsch@pt.lu" className="hover:text-amber-400 transition-colors">postkutsch@pt.lu</a>
          </div>
          <p className="text-stone-700 pt-8">© {new Date().getFullYear()} Restaurant Postkutsch. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
