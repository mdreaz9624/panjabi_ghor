import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

export default function About() {
  return (
    <PageShell title="About Us" subtitle="Premium Panjabis for every occasion." narrow>
      <div className="space-y-5 leading-relaxed text-pg-muted">
        <p>{SITE.description}</p>
        <p>We keep things simple: honest fabrics, clean tailoring and fair prices, with delivery across Bangladesh and cash on delivery so you can order with confidence.</p>
        <p>Questions about sizing or fabric? Message us on <a className="font-semibold text-pg-green-700 underline" href={whatsappLink()}>WhatsApp</a> and we will help you choose.</p>
      </div>
    </PageShell>
  );
}
