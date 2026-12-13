import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/auth/SignOutButton";
import PageShell from "@/components/ui/PageShell";
import { getSession, isAdminEmail } from "@/lib/auth";
import { db, hasDb } from "@/lib/mongodb";
import type { Order } from "@/lib/types";
import { taka } from "@/lib/utils";

export const metadata: Metadata = { title: "My Account" };
export const dynamic = "force-dynamic";

export default async function Account() {
  const session = await getSession();
  if (!session) redirect("/auth/signin?next=/account");

  let orders: Order[] = [];
  if (hasDb) {
    orders = (await db.collection("orders").find({ userId: session.user.id }, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(50).toArray()) as unknown as Order[];
  }

  return (
    <PageShell title={`Hello, ${session.user.name.split(" ")[0]}`} subtitle={session.user.email}>
      <div className="mb-8 flex flex-wrap gap-3">
        {isAdminEmail(session.user.email) && <Link href="/admin" className="pg-btn pg-btn-red">Admin panel</Link>}
        <SignOutButton />
      </div>
      <h2 className="font-display mb-4 text-2xl font-bold">My orders</h2>
      {orders.length === 0 ? (
        <p className="pg-card p-8 text-center text-pg-muted">No orders yet. <Link className="font-semibold text-pg-green-700 underline" href="/shop">Start shopping</Link></p>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.orderNo} className="pg-card flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
              <div>
                <p className="font-semibold">{o.orderNo}</p>
                <p className="text-sm text-pg-muted">{new Date(o.createdAt).toLocaleDateString("en-GB")} · {o.items.reduce((s, i) => s + i.qty, 0)} item(s)</p>
              </div>
              <span className="rounded-full bg-pg-green-50 px-3 py-1 text-xs font-semibold capitalize text-pg-green-800">{o.status}</span>
              <span className="font-bold text-pg-green-700">{taka(o.total)}</span>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
