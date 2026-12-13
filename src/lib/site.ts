export const SITE = {
  name: "Panjabi Ghor",
  short: "PG",
  tagline: "We Believe in Quality",
  description: "Premium Panjabis, waistcoats and kids wear from Panjabi Ghor, Bangladesh. We believe in quality.",
  url: "https://panjabi-ghor-clients.vercel.app",
  phone: "+880 1718131859",
  whatsapp: "8801718131859",
  email: "info.panjabi.ghor@gmail.com",
  hours: "Mon - Fri / 8:00 - 18:00",
  facebook: "https://www.facebook.com/PGPanjabiGhor",
  instagram: "https://www.instagram.com/pg_panjabi_ghor/",
  map: "https://share.google/cSb4ZqiGvgNBEtpvV",
  shipping: { dhaka: 70, outside: 130, freeAbove: 5000 },
};

export const whatsappLink = (text = "Assalamu alaikum, I want to know about your Panjabi collection.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const CATEGORIES = [
  { slug: "panjabi", label: "Panjabi", image: "/images/products/new-style.webp" },
  { slug: "waistcoat", label: "Waistcoat", image: "/images/products/waistcoat-collection.webp" },
  { slug: "kids", label: "Kids Wear", image: "/images/products/kids-cream.webp" },
] as const;

export const BANNERS = [
  { id: 1, theme: "green", category: "Eid Exclusive", title: "Premium Panjabi Collection", subtitle: "Fine fabrics and traditional elegance, crafted for your special day.", button: "Shop Now", href: "/shop?category=panjabi", image: "/images/products/new-style.webp" },
  { id: 2, theme: "red", category: "New Arrivals", title: "Modern Fit Cotton Panjabis", subtitle: "Breathable, stylish and made for daily wear. Explore our latest drop.", button: "Explore Now", href: "/new-products", image: "/images/products/new-arrival.webp" },
  { id: 3, theme: "green", category: "Waistcoat Collection", title: "Dress Up Any Panjabi", subtitle: "Tailored waistcoats in soft colours for weddings and festivals.", button: "View Collection", href: "/shop?category=waistcoat", image: "/images/products/waistcoat-collection.webp" },
  { id: 4, theme: "red", category: "Kids Special", title: "Little Panjabis, Big Smiles", subtitle: "Soft, comfortable festive wear for your little ones.", button: "Shop Kids", href: "/shop?category=kids", image: "/images/products/kids-maroon.webp" },
] as const;
