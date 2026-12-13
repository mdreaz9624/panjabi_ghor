export const taka = (n: number) => `৳${Math.round(n).toLocaleString("en-US")}`;

export const discountPercent = (price: number, old?: number) =>
  old && old > price ? Math.round(((old - price) / old) * 100) : 0;

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Keep the last 10 digits so +8801..., 8801... and 01... all compare equal. */
export const normalizePhone = (p: string) => p.replace(/\D/g, "").slice(-10);
