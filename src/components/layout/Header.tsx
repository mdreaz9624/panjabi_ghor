"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { signOut, useSession } from "@/lib/auth-client";
import { SITE } from "@/lib/site";
import { taka } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/new-products", label: "New Arrivals" },
  { href: "/discounted-products", label: "Discounted Products" },
  { href: "/brand", label: "Brand" },
  { href: "/track-order", label: "Track Order" },
];

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={d} />
    </svg>
  );
}
const I = {
  heart: "M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 6c-2.3 4.4-9.3 9-9.3 9z",
  user: "M20 21a8 8 0 1 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  bag: "M6 7h12l1 13H5L6 7zM9 7a3 3 0 0 1 6 0",
  search: "M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
};

export default function Header() {
  const router = useRouter();
  const { count, subtotal, wishlist } = useCart();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const logout = async () => {
    await signOut();
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-pg-brand text-white text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2">
          <p className="truncate font-medium">🔥 Eid offer: special discount prices coming soon</p>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hidden shrink-0 items-center gap-1.5 hover:underline sm:flex">
            <Icon d={I.phone} className="h-4 w-4" /> {SITE.phone}
          </a>
        </div>
      </div>

      <div className="border-b border-pg-line bg-pg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 sm:gap-3 lg:gap-8">
          <button className="rounded-xl p-2 hover:bg-pg-green-50 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon d={I.menu} className="h-6 w-6" />
          </button>

          <Link href="/" className="flex shrink-0 items-center" aria-label="Panjabi Ghor home">
            <Image src="/images/pg-logo.webp" alt="PG Panjabi Ghor, we believe in quality" width={96} height={82} priority className="h-11 w-auto sm:h-14" />
          </Link>

          <form action="/shop" className="relative mx-auto hidden max-w-xl flex-1 md:block" role="search">
            <input name="q" placeholder="Search panjabi, waistcoat, kids wear..." className="pg-input !rounded-full !pr-14" aria-label="Search products" />
            <button className="bg-pg-green absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full text-white" aria-label="Search"><Icon d={I.search} className="h-4 w-4" /></button>
          </form>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-2">
            <button className="rounded-xl p-2 hover:bg-pg-green-50 md:hidden" onClick={() => setSearchOpen((v) => !v)} aria-label="Search"><Icon d={I.search} /></button>
            <Link href="/wishlist" className="relative rounded-xl p-2 hover:bg-pg-green-50" aria-label="Wishlist">
              <Icon d={I.heart} />
              {wishlist.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-pg-red-600 px-1 text-[10px] font-bold text-white">{wishlist.length}</span>}
            </Link>
            <Link href={session ? "/account" : "/auth/signin"} className="flex items-center gap-2 rounded-xl p-2 text-sm font-medium hover:bg-pg-green-50 sm:px-3" aria-label="Account">
              <Icon d={I.user} /> <span className="hidden xl:inline">{session ? session.user.name.split(" ")[0] : "Login / Register"}</span>
            </Link>
            <Link href="/cart" className="pg-btn pg-btn-green !min-h-10 !px-3 sm:!px-4" aria-label="Cart">
              <Icon d={I.bag} />
              <span className="hidden sm:inline">{taka(subtotal)}</span>
              <span className="rounded-full bg-white/25 px-1.5 text-xs">{count}</span>
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form action="/shop" className="border-t border-pg-line px-4 py-3 md:hidden" role="search">
            <input name="q" autoFocus placeholder="Search products..." className="pg-input !rounded-full" aria-label="Search products" />
          </form>
        )}

        <nav className="hidden border-t border-pg-line lg:block" aria-label="Main">
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group relative block px-4 py-3 text-sm font-medium text-pg-ink/80 hover:text-pg-green-700">
                  {n.label}
                  <span className="absolute inset-x-4 bottom-1.5 h-0.5 origin-left scale-x-0 rounded bg-pg-red-600 transition-transform group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-pg-ink/50 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute left-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-pg-surface shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="bg-pg-green flex items-center justify-between p-4 text-white">
            <span className="font-display text-lg font-semibold">Panjabi Ghor</span>
            <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 hover:bg-white/15" aria-label="Close menu"><Icon d={I.close} /></button>
          </div>
          <ul className="flex-1 overflow-y-auto p-3">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3.5 font-medium hover:bg-pg-green-50">{n.label}</Link></li>
            ))}
            <li className="mt-2 border-t border-pg-line pt-2">
              {session ? (
                <>
                  <Link href="/account" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3.5 font-medium hover:bg-pg-green-50">My Account</Link>
                  <button onClick={logout} className="block w-full rounded-xl px-4 py-3.5 text-left font-medium text-pg-red-600 hover:bg-pg-red-50">Log out</button>
                </>
              ) : (
                <Link href="/auth/signin" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3.5 font-medium hover:bg-pg-green-50">Login / Register</Link>
              )}
            </li>
          </ul>
          <a href={`https://wa.me/${SITE.whatsapp}`} className="pg-btn pg-btn-green m-4">WhatsApp {SITE.phone}</a>
        </aside>
      </div>
    </header>
  );
}
