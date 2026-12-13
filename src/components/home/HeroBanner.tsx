"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type Banner = { id: number; theme: string; category: string; title: string; subtitle: string; button: string; href: string; image: string };

export default function HeroBanner({ banners }: { banners: readonly Banner[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = banners.length;
  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, n, go]);

  return (
    <section className="relative mx-auto mt-4 max-w-7xl overflow-hidden rounded-3xl sm:mt-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Featured offers">
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {banners.map((b, idx) => {
          const red = b.theme === "red";
          return (
            <article key={b.id} aria-hidden={idx !== i} className={`${red ? "bg-pg-red" : "bg-pg-green"} relative grid min-w-full grid-cols-1 items-center gap-6 overflow-hidden px-6 pb-14 pt-8 sm:px-10 md:grid-cols-2 md:px-14 md:py-12`}>
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
              <div className="relative z-10 order-2 text-white md:order-1">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest">{b.category}</span>
                <h2 className="font-display mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{b.title}</h2>
                <p className="mt-3 max-w-md text-sm text-white/85 sm:text-base">{b.subtitle}</p>
                <Link href={b.href} tabIndex={idx === i ? 0 : -1} className={`pg-btn mt-6 ${red ? "bg-white !text-pg-green-800 shadow-lg" : "pg-btn-red"}`}>{b.button} →</Link>
              </div>
              <div className="relative z-10 order-1 mx-auto aspect-[4/5] w-44 sm:w-56 md:order-2 md:w-72 lg:w-80">
                <Image src={b.image} alt={b.title} fill sizes="(max-width: 768px) 224px, 320px" priority={idx === 0} className="rounded-2xl object-cover shadow-2xl ring-4 ring-white/20" />
              </div>
            </article>
          );
        })}
      </div>
      <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-xl text-white backdrop-blur hover:bg-white/35 md:grid">‹</button>
      <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-xl text-white backdrop-blur hover:bg-white/35 md:grid">›</button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {banners.map((b, k) => <button key={b.id} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? "w-7 bg-white" : "w-2 bg-white/50"}`} />)}
      </div>
    </section>
  );
}
