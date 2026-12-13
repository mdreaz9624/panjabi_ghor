import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { discountPercent, taka } from "@/lib/utils";
import WishButton from "./WishButton";

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const off = discountPercent(p.price, p.oldPrice);
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-pg-line bg-pg-surface shadow-pg-card transition duration-300 hover:-translate-y-1 hover:shadow-pg-lift">
      <Link href={`/product/${p.slug}`} className="block" aria-label={p.name}>
        <div className="relative aspect-[4/5] overflow-hidden bg-pg-green-50">
          <Image src={p.image} alt={p.name} fill priority={priority} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
          {p.stock === 0 && <span className="absolute inset-x-0 bottom-0 bg-pg-ink/70 py-1.5 text-center text-xs font-semibold text-white">Out of stock</span>}
        </div>
        <div className="p-3 sm:p-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-pg-green-600">{p.category}</p>
          <h3 className="mt-0.5 line-clamp-2 min-h-[2.5rem] text-sm font-semibold sm:text-base">{p.name}</h3>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-base font-bold text-pg-green-700 sm:text-lg">{taka(p.price)}</span>
            {p.oldPrice && p.oldPrice > p.price && <span className="text-xs text-pg-muted line-through">{taka(p.oldPrice)}</span>}
          </div>
        </div>
      </Link>
      {(off > 0 || p.isNew) && (
        <span className="bg-pg-red pointer-events-none absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-bold text-white">{off > 0 ? `-${off}%` : "New"}</span>
      )}
      <WishButton slug={p.slug} className="absolute right-2 top-2" />
    </article>
  );
}
