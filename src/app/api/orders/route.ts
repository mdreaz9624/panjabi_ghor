


import { NextResponse } from "next/server";
import { z } from "zod";
import { db, hasDb } from "@/lib/mongodb";
import { sendOrderToSheet, sheetsEnabled } from "@/lib/sheets";
import { getSession } from "@/lib/auth";
import { getProduct } from "@/lib/products";
import { SITE } from "@/lib/site";
import type { Order } from "@/lib/types";

const schema = z.object({
  items: z.array(z.object({ slug: z.string(), size: z.string(), qty: z.number().int().min(1).max(20) })).min(1).max(30),
  customer: z.object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().regex(/^(\+?88)?01[3-9]\d{8}$/, "Enter a valid Bangladeshi mobile number"),
    address: z.string().trim().min(8).max(300),
    city: z.enum(["Dhaka", "Outside Dhaka"]),
    area: z.string().trim().max(80).optional(),
    note: z.string().trim().max(300).optional(),
  }),
});

const makeOrderNo = () => {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `PG${ymd}${Math.floor(1000 + Math.random() * 9000)}`;
};

export async function POST(req: Request) {
  if (!hasDb && !sheetsEnabled) return NextResponse.json({ error: "Orders are not available yet. Please order via WhatsApp." }, { status: 503 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid order" }, { status: 400 });
  const { items, customer } = parsed.data;

  // Never trust prices from the browser: rebuild every line from the catalogue.
  const lines: Order["items"] = [];
  for (const it of items) {
    const p = await getProduct(it.slug);
    if (!p) return NextResponse.json({ error: `Product not found: ${it.slug}` }, { status: 400 });
    if (!p.sizes.includes(it.size)) return NextResponse.json({ error: `Invalid size for ${p.name}` }, { status: 400 });
    lines.push({ code: p.code, slug: p.slug, name: p.name, image: p.image, size: it.size, price: p.price, qty: it.qty });
  }
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const ship = customer.city === "Dhaka" ? SITE.shipping.dhaka : SITE.shipping.outside;
  const shipping = subtotal >= SITE.shipping.freeAbove ? 0 : ship;

  const session = await getSession().catch(() => null);
  const order: Order = {
    orderNo: makeOrderNo(),
    userId: session?.user.id,
    items: lines,
    customer,
    subtotal,
    shipping,
    total: subtotal + shipping,
    status: "pending",
    paymentMethod: "cod",
    createdAt: new Date().toISOString(),
  };
  // 1) Save in MongoDB (if configured)  2) Append rows to the Google Sheet (if configured)
  let saved = false;
  if (hasDb) {
    try {
      await db.collection("orders").insertOne({ ...order });
      saved = true;
    } catch (e) {
      console.error("[orders] insert failed", e);
    }
  }
  const synced = await sendOrderToSheet(order);
  if (!saved && !synced) {
    return NextResponse.json({ error: "Could not save your order. Please try again or use WhatsApp." }, { status: 500 });
  }
  if (saved && synced) await db.collection("orders").updateOne({ orderNo: order.orderNo }, { $set: { sheetSynced: true } }).catch(() => {});
  return NextResponse.json({ orderNo: order.orderNo, total: order.total, sheetSynced: synced });
}