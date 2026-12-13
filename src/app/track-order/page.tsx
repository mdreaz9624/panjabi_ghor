

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import OrderSuccessModal from "@/components/shop/OrderSuccessModal";
import PageShell from "@/components/ui/PageShell";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/site";
import { taka } from "@/lib/utils";

const STEPS = ["pending", "confirmed", "shipped", "delivered"] as const;
type Result = { orderNo: string; status: string; total: number; createdAt: string; items: { code?: string; name: string; size: string; qty: number }[] };

export default function TrackOrderPage() {
  const { lines, subtotal, clear, ready } = useCart();

  // ----- order form state
  const [city, setCity] = useState<"Dhaka" | "Outside Dhaka">("Dhaka");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ orderNo: string; total: number; phone: string } | null>(null);

  // ----- tracker state
  const [orderNo, setOrderNo] = useState("");
  const [tPhone, setTPhone] = useState("");
  const [res, setRes] = useState<Result | null>(null);
  const [tError, setTError] = useState("");
  const [tBusy, setTBusy] = useState(false);

  const ship = subtotal >= SITE.shipping.freeAbove ? 0 : city === "Dhaka" ? SITE.shipping.dhaka : SITE.shipping.outside;

  async function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ slug: l.slug, size: l.size, qty: l.qty })),
          customer: { name: f.get("name"), phone: f.get("phone"), address: f.get("address"), city, area: f.get("area") || undefined, note: f.get("note") || undefined },
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error ?? "Something went wrong");
      setDone({ orderNo: d.orderNo, total: d.total, phone: String(f.get("phone")) });
      setOrderNo(d.orderNo);
      setTPhone(String(f.get("phone")));
      clear();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function track(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTBusy(true); setTError(""); setRes(null);
    const q = new URLSearchParams({ orderNo, phone: tPhone });
    const r = await fetch(`/api/orders/track?${q}`);
    const d = await r.json();
    setTBusy(false);
    r.ok ? setRes(d) : setTError(d.error ?? "Could not find your order.");
  }

  const idx = res ? STEPS.indexOf(res.status as (typeof STEPS)[number]) : -1;

  return (
    <PageShell title="Track Order" subtitle="Confirm your order below, or track an order you already placed.">
      {/* ================= PART 1: complete the order from the cart ================= */}
      {ready && lines.length > 0 && (
        <form onSubmit={placeOrder} className="mb-14 grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="pg-card space-y-4 p-5 sm:p-7">
            <h2 className="font-display text-xl font-bold">Your details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="pg-label" htmlFor="name">Full name</label><input id="name" name="name" required minLength={2} autoComplete="name" className="pg-input" /></div>
              <div><label className="pg-label" htmlFor="phone">Phone number</label><input id="phone" name="phone" required inputMode="tel" placeholder="01XXXXXXXXX" autoComplete="tel" className="pg-input" /></div>
            </div>
            <fieldset>
              <legend className="pg-label">Delivery area</legend>
              <div className="grid grid-cols-2 gap-3">
                {(["Dhaka", "Outside Dhaka"] as const).map((c) => (
                  <label key={c} className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition ${city === c ? "border-pg-green-600 bg-pg-green-50 text-pg-green-800" : "border-pg-line bg-white"}`}>
                    <input type="radio" name="city" className="sr-only" checked={city === c} onChange={() => setCity(c)} /> {c}
                  </label>
                ))}
              </div>
            </fieldset>
            <div><label className="pg-label" htmlFor="area">Thana / area (optional)</label><input id="area" name="area" className="pg-input" /></div>
            <div><label className="pg-label" htmlFor="address">Full address</label><textarea id="address" name="address" required minLength={8} rows={3} autoComplete="street-address" className="pg-input" /></div>
            <div><label className="pg-label" htmlFor="note">Note (optional)</label><textarea id="note" name="note" rows={2} className="pg-input" /></div>
            {error && <p role="alert" className="rounded-xl bg-pg-red-50 px-4 py-3 text-sm font-medium text-pg-red-700">{error}</p>}
          </div>

          <aside className="pg-card h-fit space-y-3 p-5 lg:sticky lg:top-40">
            <h2 className="font-display text-xl font-bold">Order summary</h2>
            <ul className="divide-y divide-pg-line">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-3 py-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-pg-green-50"><Image src={l.image} alt={l.name} fill sizes="56px" className="object-cover" /></div>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="line-clamp-1 font-semibold">{l.name}</p>
                    <p className="text-pg-muted">Code: <span className="font-semibold text-pg-ink">{l.code ?? "-"}</span></p>
                    <p className="text-pg-muted">Size: <span className="font-semibold text-pg-ink">{l.size}</span> · Qty: {l.qty}</p>
                  </div>
                  <p className="shrink-0 text-sm font-bold text-pg-green-700">{taka(l.price * l.qty)}</p>
                </li>
              ))}
            </ul>
            <div className="flex justify-between text-sm"><span className="text-pg-muted">Subtotal</span><span>{taka(subtotal)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-pg-muted">Delivery</span><span>{ship === 0 ? "Free" : taka(ship)}</span></div>
            <div className="flex justify-between border-t border-pg-line pt-3 text-lg font-bold"><span>Total</span><span className="text-pg-green-700">{taka(subtotal + ship)}</span></div>
            <button disabled={busy} className="pg-btn pg-btn-red w-full">{busy ? "Placing order..." : "Confirm Order (Cash on Delivery)"}</button>
            <Link href="/cart" className="block text-center text-sm font-medium text-pg-green-700 hover:underline">← Back to cart</Link>
          </aside>
        </form>
      )}

      {ready && lines.length === 0 && !done && (
        <p className="pg-card mb-10 p-6 text-center text-pg-muted">Your cart is empty. <Link href="/shop" className="font-semibold text-pg-green-700 underline">Pick a product</Link> and press <strong>Order Now</strong> to place an order here.</p>
      )}

      {/* ================= PART 2: track an existing order ================= */}
      <section className="mx-auto max-w-3xl">
        <h2 className="font-display mb-4 text-2xl font-bold">Track an order</h2>
        <form onSubmit={track} className="pg-card grid gap-4 p-5 sm:grid-cols-2 sm:p-7">
          <div><label className="pg-label" htmlFor="orderNo">Order number</label><input id="orderNo" required value={orderNo} onChange={(e) => setOrderNo(e.target.value)} placeholder="PG2612091234" className="pg-input uppercase" /></div>
          <div><label className="pg-label" htmlFor="tphone">Phone number</label><input id="tphone" required inputMode="tel" value={tPhone} onChange={(e) => setTPhone(e.target.value)} placeholder="01XXXXXXXXX" className="pg-input" /></div>
          <button disabled={tBusy} className="pg-btn pg-btn-green sm:col-span-2">{tBusy ? "Searching..." : "Track order"}</button>
          {tError && <p role="alert" className="rounded-xl bg-pg-red-50 px-4 py-3 text-sm font-medium text-pg-red-700 sm:col-span-2">{tError}</p>}
        </form>

        {res && (
          <div className="pg-card mt-6 p-5 sm:p-7">
            <div className="flex flex-wrap justify-between gap-2">
              <p className="font-semibold">Order {res.orderNo}</p>
              <p className="text-sm text-pg-muted">{new Date(res.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
            </div>
            {res.status === "cancelled" ? (
              <p className="mt-4 rounded-xl bg-pg-red-50 p-3 text-sm font-semibold text-pg-red-700">This order was cancelled.</p>
            ) : (
              <ol className="mt-5 grid grid-cols-4 gap-2 text-center text-xs sm:text-sm">
                {STEPS.map((s, i) => (
                  <li key={s}>
                    <div className={`mx-auto grid h-9 w-9 place-items-center rounded-full font-bold ${i <= idx ? "bg-pg-green text-white" : "bg-pg-line text-pg-muted"}`}>{i < idx ? "✓" : i + 1}</div>
                    <p className={`mt-2 capitalize ${i <= idx ? "font-semibold text-pg-green-800" : "text-pg-muted"}`}>{s}</p>
                  </li>
                ))}
              </ol>
            )}
            <ul className="mt-5 divide-y divide-pg-line text-sm">
              {res.items.map((it, k) => <li key={k} className="py-2">{it.code && <span className="mr-2 rounded bg-pg-green-50 px-1.5 py-0.5 text-xs font-semibold text-pg-green-800">{it.code}</span>}{it.name} ({it.size}) × {it.qty}</li>)}
            </ul>
            <p className="mt-3 text-right font-bold text-pg-green-700">Total {taka(res.total)}</p>
          </div>
        )}
      </section>

      {done && <OrderSuccessModal orderNo={done.orderNo} total={done.total} phone={done.phone} onClose={() => setDone(null)} />}
    </PageShell>
  );
}