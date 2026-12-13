


import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductActions from "@/components/shop/ProductActions";
import ProductGrid from "@/components/shop/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProduct, getProducts } from "@/lib/products";
import { discountPercent, taka } from "@/lib/utils";

export const revalidate = 60;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return p ? { title: p.name, description: p.description, openGraph: { images: [p.image] } } : {};
}

export default async function ProductPage({ params }: Props) {
  const p = await getProduct((await params).slug);
  if (!p) notFound();
  const related = (await getProducts({ category: p.category })).filter((x) => x.slug !== p.slug).slice(0, 4);
  const off = discountPercent(p.price, p.oldPrice);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-10">
      <nav className="mb-5 text-sm text-pg-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-pg-green-700">Home</Link> / <Link href="/shop" className="hover:text-pg-green-700">Shop</Link> / <span className="text-pg-ink">{p.name}</span>
      </nav>
      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-pg-green-50 shadow-pg-card md:max-w-none">
          <Image src={p.image} alt={p.name} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          {off > 0 && <span className="bg-pg-red absolute left-4 top-4 rounded-full px-3 py-1 text-sm font-bold text-white">-{off}%</span>}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.25em] text-pg-red-600">{p.category}</p>
          <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">{p.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-pg-green-700">{taka(p.price)}</span>
            {p.oldPrice && p.oldPrice > p.price && <span className="text-lg text-pg-muted line-through">{taka(p.oldPrice)}</span>}
          </div>
          <p className="mt-4 leading-relaxed text-pg-muted">{p.description}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="pg-card p-3"><dt className="text-pg-muted">Product code</dt><dd className="font-semibold">{p.code}</dd></div>
            <div className="pg-card p-3"><dt className="text-pg-muted">Fabric</dt><dd className="font-semibold">{p.fabric}</dd></div>
            <div className="pg-card p-3"><dt className="text-pg-muted">Availability</dt><dd className={`font-semibold ${p.stock ? "text-pg-green-700" : "text-pg-red-600"}`}>{p.stock ? "In stock" : "Out of stock"}</dd></div>
          </dl>
          <ProductActions p={p} />
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeading title="You may also" accent="like" />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}