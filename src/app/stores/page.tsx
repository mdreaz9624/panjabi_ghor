import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Our Store" };

export default function Stores() {
  const rows = [
    ["Phone / WhatsApp", SITE.phone, `tel:${SITE.phone.replace(/\s/g, "")}`],
    ["Email", SITE.email, `mailto:${SITE.email}`],
    ["Facebook", "PGPanjabiGhor", SITE.facebook],
    ["Instagram", "@pg_panjabi_ghor", SITE.instagram],
  ];
  return (
    <PageShell title="Visit Us" subtitle={`Open ${SITE.hours}`} narrow>
      <div className="pg-card divide-y divide-pg-line">
        {rows.map(([k, v, h]) => (
          <a key={k} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center justify-between gap-4 p-4 hover:bg-pg-green-50 sm:p-5">
            <span className="text-sm text-pg-muted">{k}</span><span className="font-semibold text-pg-green-800">{v}</span>
          </a>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={SITE.map} target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn-red">Open in Google Maps</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn-green">Message on WhatsApp</a>
      </div>
    </PageShell>
  );
}
