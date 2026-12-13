const ITEMS = [
  { t: "Premium Fabric", d: "Carefully chosen cotton and jacquard blends", i: "M5 3h14l2 5-9 13L3 8l2-5z" },
  { t: "Cash on Delivery", d: "Pay when your order arrives", i: "M3 7h18v10H3zM9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" },
  { t: "Fast Delivery", d: "All over Bangladesh", i: "M3 7h11v9H3zM14 10h4l3 3v3h-7" },
  { t: "Easy Support", d: "Chat with us on WhatsApp", i: "M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-5.1A8.4 8.4 0 1 1 21 11.5z" },
];

export default function TrustBar() {
  return (
    <section className="mx-auto mt-8 grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4">
      {ITEMS.map((x) => (
        <div key={x.t} className="pg-card flex items-center gap-3 p-4">
          <span className="bg-pg-green grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={x.i} /></svg>
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{x.t}</p>
            <p className="hidden text-xs text-pg-muted sm:block">{x.d}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
