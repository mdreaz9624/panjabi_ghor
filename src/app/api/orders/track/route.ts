import { NextResponse } from "next/server";
import { db, hasDb } from "@/lib/mongodb";
import { normalizePhone } from "@/lib/utils";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNo = (searchParams.get("orderNo") ?? "").trim().toUpperCase();
  const phone = normalizePhone(searchParams.get("phone") ?? "");
  if (!orderNo || phone.length < 10) return NextResponse.json({ error: "Enter your order number and phone." }, { status: 400 });
  if (!hasDb) return NextResponse.json({ error: "Tracking is not available right now." }, { status: 503 });

  const order = await db.collection("orders").findOne({ orderNo }, { projection: { _id: 0 } });
  // Same message for "not found" and "wrong phone" so order numbers cannot be probed.
  if (!order || normalizePhone(order.customer.phone) !== phone) return NextResponse.json({ error: "No order found with these details." }, { status: 404 });
  return NextResponse.json({ orderNo: order.orderNo, status: order.status, total: order.total, createdAt: order.createdAt, items: order.items });
}
