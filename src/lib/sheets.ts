import type { Order } from "./types";

export const sheetsEnabled = Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL);

/** One row per product line, so the authority can filter and total in Google Sheets.
 *  Delivery charge and order total are written on the first line of each order only. */
export function orderToRows(o: Order): (string | number)[][] {
  const when = new Date(o.createdAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" });
  return o.items.map((i, n) => [
    when,
    o.orderNo,
    o.customer.name,
    o.customer.phone,
    o.customer.address,
    [o.customer.area, o.customer.city].filter(Boolean).join(", "),
    i.code,
    i.name,
    i.size,
    i.qty,
    i.price,
    i.price * i.qty,
    n === 0 ? o.shipping : "",
    n === 0 ? o.total : "",
    o.status,
    n === 0 ? (o.customer.note ?? "") : "",
  ]);
}

/** Sends the order to the Google Apps Script web app. Returns true when the sheet accepted it. */
export async function sendOrderToSheet(o: Order): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.GOOGLE_SHEET_SECRET ?? "", rows: orderToRows(o) }),
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      console.error("[sheets] rejected:", res.status, data);
      return false;
    }
    return true;
  } catch (e) {
    console.error("[sheets] failed:", (e as Error).message);
    return false;
  }
}