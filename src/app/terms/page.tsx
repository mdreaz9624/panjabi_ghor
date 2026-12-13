import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Page() {
  return (
    <PageShell title="Terms of Service" subtitle="Please read before ordering." narrow>
      <div className="space-y-4 leading-relaxed text-pg-muted">
        <p>Prices are in Bangladeshi Taka and may change without notice. An order is confirmed when our team contacts you by phone.</p>
        <p>Product colours may look slightly different on different screens. Delivery times depend on your location and courier.</p>
      </div>
    </PageShell>
  );
}
