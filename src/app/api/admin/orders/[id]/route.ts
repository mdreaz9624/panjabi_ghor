import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/mongodb";
import { getSession, isAdminEmail } from "@/lib/auth";

const schema = z.object({ status: z.enum(["pending", "confirmed", "shipped", "delivered", "cancelled"]) });

// [id] is the order number, e.g. PG2612091234
export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!isAdminEmail(session?.user.email)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await ctx.params;
  const body = schema.safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const r = await db.collection("orders").updateOne({ orderNo: id }, { $set: { status: body.data.status } });
  return r.matchedCount ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
}
