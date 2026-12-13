


export type Category = "panjabi" | "waistcoat" | "kids";

export type Product = {
  code: string; // e.g. PG-1001
  slug: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  fabric: string;
  sizes: string[];
  stock: number;
  featured: boolean;
  isNew: boolean;
  createdAt: string;
};

export type OrderItem = { code: string; slug: string; name: string; image: string; size: string; price: number; qty: number };

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

export type Order = {
  orderNo: string;
  userId?: string;
  items: OrderItem[];
  customer: { name: string; phone: string; address: string; city: string; area?: string; note?: string };
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentMethod: "cod";
  sheetSynced?: boolean;
  createdAt: string;
};