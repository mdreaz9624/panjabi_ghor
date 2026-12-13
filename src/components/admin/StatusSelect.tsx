"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const OPTIONS = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function StatusSelect({ orderNo, status }: { orderNo: string; status: string }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [busy, setBusy] = useState(false);

  async function change(next: string) {
    const prev = value;
    setValue(next); setBusy(true);
    const r = await fetch(`/api/admin/orders/${orderNo}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: next }) });
    setBusy(false);
    if (!r.ok) setValue(prev); else router.refresh();
  }

  return (
    <select value={value} disabled={busy} onChange={(e) => change(e.target.value)} className="pg-input !min-h-10 !w-auto !py-1 capitalize" aria-label={`Status for ${orderNo}`}>
      {OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
