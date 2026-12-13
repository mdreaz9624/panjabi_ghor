

"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductForm() {
  const router = useRouter();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const form = e.currentTarget;
    const f = new FormData(form);
    const body = {
      code: f.get("code") || undefined, name: f.get("name"), category: f.get("category"), price: f.get("price"),
      oldPrice: f.get("oldPrice") || undefined, image: f.get("image"), description: f.get("description"),
      fabric: f.get("fabric"), sizes: f.get("sizes"), stock: f.get("stock"),
      featured: f.get("featured") === "on", isNew: f.get("isNew") === "on",
    };
    const r = await fetch("/api/admin/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json();
    setBusy(false);
    if (r.ok) { setMsg({ ok: true, text: "Product added." }); form.reset(); router.refresh(); }
    else setMsg({ ok: false, text: d.error ?? "Could not add product" });
  }

  return (
    <form onSubmit={submit} className="pg-card grid gap-4 p-5 sm:grid-cols-2 sm:p-7">
      <div><label className="pg-label" htmlFor="p-code">Product code (blank = automatic)</label><input id="p-code" name="code" placeholder="PG-1012" className="pg-input uppercase" /></div>
      <div><label className="pg-label" htmlFor="p-name">Name</label><input id="p-name" name="name" required className="pg-input" /></div>
      <div><label className="pg-label" htmlFor="p-cat">Category</label>
        <select id="p-cat" name="category" className="pg-input"><option value="panjabi">Panjabi</option><option value="waistcoat">Waistcoat</option><option value="kids">Kids</option></select></div>
      <div><label className="pg-label" htmlFor="p-fabric">Fabric</label><input id="p-fabric" name="fabric" required className="pg-input" /></div>
      <div><label className="pg-label" htmlFor="p-price">Price (৳)</label><input id="p-price" name="price" type="number" min={1} required className="pg-input" /></div>
      <div><label className="pg-label" htmlFor="p-old">Old price (৳, optional)</label><input id="p-old" name="oldPrice" type="number" min={0} className="pg-input" /></div>
      <div><label className="pg-label" htmlFor="p-sizes">Sizes (comma separated)</label><input id="p-sizes" name="sizes" required defaultValue="M, L, XL, XXL" className="pg-input" /></div>
      <div><label className="pg-label" htmlFor="p-stock">Stock</label><input id="p-stock" name="stock" type="number" min={0} required defaultValue={10} className="pg-input" /></div>
      <div className="sm:col-span-2"><label className="pg-label" htmlFor="p-img">Image path or URL (e.g. /images/products/my-photo.webp)</label><input id="p-img" name="image" required className="pg-input" /></div>
      <div className="sm:col-span-2"><label className="pg-label" htmlFor="p-desc">Description</label><textarea id="p-desc" name="description" required minLength={10} rows={3} className="pg-input" /></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="featured" /> Featured on home page</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="isNew" defaultChecked /> Mark as new</label>
      <div className="flex items-center gap-4 sm:col-span-2">
        <Button type="submit" isDisabled={busy} className="pg-btn pg-btn-green">{busy ? "Saving..." : "Add product"}</Button>
        {msg && <p role="status" className={`text-sm font-medium ${msg.ok ? "text-pg-green-700" : "text-pg-red-600"}`}>{msg.text}</p>}
      </div>
    </form>
  );
}