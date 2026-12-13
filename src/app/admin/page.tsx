import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import StatusSelect from "@/components/admin/StatusSelect";
import PageShell from "@/components/ui/PageShell";
import { getSession, isAdminEmail } from "@/lib/auth";
import { db, hasDb } from "@/lib/mongodb";
import type { Order } from "@/lib/types";
import { taka } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Admin() {
  const session = await getSession();
  if (!session) redirect("/auth/signin?next=/admin");
  if (!isAdminEmail(session.user.email)) notFound();

  const orders = hasDb
    ? ((await db.collection("orders").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(100).toArray()) as unknown as Order[])
    : [];
  const revenue = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);

  return (
    <PageShell title="Admin" subtitle="Orders and products">
      {!hasDb && <p className="mb-6 rounded-xl bg-pg-red-50 p-4 text-sm text-pg-red-700">MONGODB_URI is not set, so no data is available.</p>}
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        {[["Orders", orders.length], ["Pending", orders.filter((o) => o.status === "pending").length], ["Revenue", taka(revenue)]].map(([k, v]) => (
          <div key={k as string} className="pg-card p-5"><p className="text-sm text-pg-muted">{k}</p><p className="text-2xl font-bold text-pg-green-700">{v}</p></div>
        ))}
      </div>

      <h2 className="font-display mb-4 text-2xl font-bold">Recent orders</h2>
      <div className="pg-card overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-pg-green-50 text-pg-muted"><tr>{["Order", "Customer", "Items", "Total", "Status"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-pg-line">
            {orders.map((o) => (
              <tr key={o.orderNo} className="align-top">
                <td className="px-4 py-3 font-semibold">{o.orderNo}<div className="text-xs font-normal text-pg-muted">{new Date(o.createdAt).toLocaleString("en-GB")}</div></td>
                <td className="px-4 py-3">{o.customer.name}<div className="text-xs text-pg-muted">{o.customer.phone}<br />{o.customer.address}, {o.customer.city}</div></td>
                <td className="px-4 py-3">{o.items.map((i) => `${i.name} (${i.size}) × ${i.qty}`).join(", ")}</td>
                <td className="px-4 py-3 font-semibold">{taka(o.total)}</td>
                <td className="px-4 py-3"><StatusSelect orderNo={o.orderNo} status={o.status} /></td>
              </tr>
            ))}
            {orders.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-pg-muted">No orders yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 className="font-display mb-4 mt-12 text-2xl font-bold">Add product</h2>
      <ProductForm />
    </PageShell>
  );
}
