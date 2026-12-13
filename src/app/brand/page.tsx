import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/ui/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Our Brand" };

export default function Brand() {
  return (
    <PageShell title="PG Panjabi Ghor" subtitle={SITE.tagline}>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="pg-card mx-auto flex w-full max-w-sm justify-center p-6"><Image src="/images/pg-logo.webp" alt="PG Panjabi Ghor logo" width={320} height={275} className="h-auto w-64" /></div>
        <div className="space-y-4 leading-relaxed text-pg-muted">
          <p>Panjabi Ghor (PG) is built on one promise: <strong className="text-pg-green-800">we believe in quality</strong>. Every Panjabi, waistcoat and kids outfit is chosen for its fabric, stitching and finish before it reaches you.</p>
          <p>The green in our logo stands for freshness and trust. The red stands for celebration, Eid mornings, weddings and family gatherings.</p>
          <Link href="/shop" className="pg-btn pg-btn-green">Explore the collection</Link>
        </div>
      </div>
    </PageShell>
  );
}
