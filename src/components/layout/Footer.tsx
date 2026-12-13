import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

const COLS = [
  { title: "Shop", links: [["All Products", "/shop"], ["New Arrivals", "/new-products"], ["Discounted", "/discounted-products"], ["Waistcoat", "/shop?category=waistcoat"], ["Kids Wear", "/shop?category=kids"]] },
  { title: "My Account", links: [["My Account", "/account"], ["Login / Register", "/auth/signin"], ["Wishlist", "/wishlist"], ["Cart", "/cart"]] },
  { title: "Customer Service", links: [["Track Order", "/track-order"], ["Returns", "/returns"], ["About Us", "/about"], ["Our Store", "/stores"]] },
];
const SOCIAL = [
  ["Facebook", SITE.facebook], ["Instagram", SITE.instagram],
  ["WhatsApp", `https://wa.me/${SITE.whatsapp}`], ["Google Map", SITE.map],
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-pg-green-900 text-white/85">
      <div className="h-1 bg-pg-brand" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="inline-block rounded-2xl bg-white p-2"><Image src="/images/pg-logo.webp" alt="PG Panjabi Ghor" width={96} height={82} className="h-14 w-auto" /></div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{SITE.description}</p>
          <ul className="mt-5 space-y-1.5 text-sm">
            <li><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-white">{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
            <li>{SITE.hours}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {SOCIAL.map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition hover:bg-white hover:text-pg-green-800">{n}</a>
            ))}
          </div>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">{c.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {c.links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-white">{l}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Panjabi Ghor. All rights reserved. · <Link href="/privacy" className="hover:text-white">Privacy</Link> · <Link href="/terms" className="hover:text-white">Terms</Link>
      </div>
    </footer>
  );
}
