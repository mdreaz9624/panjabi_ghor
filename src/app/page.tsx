import Image from "next/image";
import Link from "next/link";
import HeroBanner from "@/components/home/HeroBanner";
import TrustBar from "@/components/home/TrustBar";
import ProductGrid from "@/components/shop/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProducts } from "@/lib/products";
import { BANNERS, CATEGORIES, SITE, whatsappLink } from "@/lib/site";

export const revalidate = 60;

export default async function Home() {
  const [featured, fresh, deals] = await Promise.all([
    getProducts({ featured: true, limit: 8 }),
    getProducts({ isNew: true, limit: 4 }),
    getProducts({ discounted: true, limit: 4 }),
  ]);

  return (
    <div className="px-4">
      <HeroBanner banners={BANNERS} />
      <TrustBar />

      <section className="mx-auto mt-14 max-w-7xl">
        <SectionHeading eyebrow="Browse" title="Shop by" accent="Category" />
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop?category=${c.slug}`} className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-pg-card sm:aspect-[5/4]">
              <Image src={c.image} alt={c.label} fill sizes="(max-width: 640px) 33vw, 400px" className="object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-pg-green-900/85 via-pg-green-900/10 to-transparent" />
              <span className="font-display absolute bottom-3 left-3 text-base font-semibold text-white sm:bottom-5 sm:left-5 sm:text-2xl">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl">
        <SectionHeading eyebrow="Our picks" title="Featured" accent="Collection" href="/shop" />
        <ProductGrid products={featured} />
      </section>

      <section className="mx-auto mt-14 max-w-7xl overflow-hidden rounded-3xl bg-pg-brand px-6 py-10 text-white sm:px-12 sm:py-14">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-white/75">Eid special</p>
            <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">Order on WhatsApp, get help choosing your size</h2>
            <p className="mt-3 max-w-xl text-white/85">Send us a message and our team will guide you on fabric, fit and delivery.</p>
          </div>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="pg-btn bg-white !text-pg-green-800 shadow-lg">Chat {SITE.phone}</a>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl">
        <SectionHeading eyebrow="Just in" title="New" accent="Arrivals" href="/new-products" />
        <ProductGrid products={fresh} />
      </section>

      {deals.length > 0 && (
        <section className="mx-auto mt-14 max-w-7xl">
          <SectionHeading eyebrow="Save more" title="Discounted" accent="Products" href="/discounted-products" />
          <ProductGrid products={deals} />
        </section>
      )}
    </div>
  );
}
