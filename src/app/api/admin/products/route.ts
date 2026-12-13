


import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/mongodb";
import { getSession, isAdminEmail } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const schema = z.object({
  code: z.string().trim().max(20).optional(),
  name: z.string().trim().min(3).max(120),
  category: z.enum(["panjabi", "waistcoat", "kids"]),
  price: z.coerce.number().int().min(1),
  oldPrice: z.coerce.number().int().min(0).optional(),
  image: z.string().trim().min(1),
  description: z.string().trim().min(10).max(1000),
  fabric: z.string().trim().min(2).max(80),
  sizes: z.string().trim().min(1),
  stock: z.coerce.number().int().min(0),
  featured: z.boolean().optional(),
  isNew: z.boolean().optional(),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!isAdminEmail(session?.user.email)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid product" }, { status: 400 });
  const d = parsed.data;
  const count = await db.collection("products").countDocuments();
  const doc = {
    code: (d.code || `PG-${1001 + count}`).toUpperCase(),
    slug: slugify(d.name),
    name: d.name, category: d.category, price: d.price,
    oldPrice: d.oldPrice && d.oldPrice > d.price ? d.oldPrice : undefined,
    image: d.image, description: d.description, fabric: d.fabric,
    sizes: d.sizes.split(",").map((s) => s.trim()).filter(Boolean),
    stock: d.stock, featured: !!d.featured, isNew: !!d.isNew,
    createdAt: new Date().toISOString(),
  };
  try {
    await db.collection("products").createIndex({ slug: 1 }, { unique: true });
    await db.collection("products").insertOne(doc);
  } catch {
    return NextResponse.json({ error: "A product with this name already exists." }, { status: 409 });
  }
  return NextResponse.json({ ok: true, slug: doc.slug });
}