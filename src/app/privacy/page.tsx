import type { Metadata } from "next";
import PageShell from "@/components/ui/PageShell";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <PageShell title="Privacy Policy" subtitle="How we handle your information." narrow>
      <div className="space-y-4 leading-relaxed text-pg-muted">
        <p>We collect only what we need to deliver your order: name, phone number, address and email for your account. We do not sell your data.</p>
        <p>Passwords are stored securely hashed. Your order details are visible only to you and our team. To delete your account or data, contact us on WhatsApp or email.</p>
      </div>
    </PageShell>
  );
}
