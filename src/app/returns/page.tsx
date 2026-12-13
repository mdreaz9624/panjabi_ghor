import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";

export const metadata: Metadata = { title: "Returns & Exchange" };

export default function Page() {
  return (
    <PageShell title="Returns & Exchange" subtitle="Simple and fair." narrow>
      <div className="space-y-4 leading-relaxed text-pg-muted">
        <p>If your Panjabi does not fit or arrives with a defect, contact us on WhatsApp within 3 days of delivery with your order number and a photo. We will arrange an exchange for another size or a refund of the product price.</p>
        <p>Items must be unworn, unwashed and in original condition. Delivery charges are not refunded unless the mistake was ours.</p>
      </div>
    </PageShell>
  );
}
