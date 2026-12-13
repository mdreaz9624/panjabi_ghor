// import { MongoClient } from "mongodb";
// import { SEED_PRODUCTS } from "../src/lib/seed-data";

// async function main() {
//   const uri = process.env.MONGODB_URI;
//   if (!uri) throw new Error("Set MONGODB_URI in .env.local first");
//   const client = new MongoClient(uri);
//   await client.connect();
//   const col = client.db(process.env.MONGODB_DB || "panjabi_ghor").collection("products");
//   await col.createIndex({ slug: 1 }, { unique: true });
//   for (const p of SEED_PRODUCTS) await col.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
//   await client.db(process.env.MONGODB_DB || "panjabi_ghor").collection("orders").createIndex({ orderNo: 1 }, { unique: true });
//   console.log(`Seeded ${SEED_PRODUCTS.length} products (existing ones were left unchanged).`);
//   await client.close();
// }
// main().catch((e) => { console.error(e); process.exit(1); });


// version 2


import { MongoClient } from "mongodb";
import { SEED_PRODUCTS } from "../src/lib/seed-data";

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Set MONGODB_URI in .env.local first");
  const client = new MongoClient(uri);
  await client.connect();
  const col = client.db(process.env.MONGODB_DB || "panjabi_ghor").collection("products");
  await col.createIndex({ slug: 1 }, { unique: true });
  for (const p of SEED_PRODUCTS) {
    const { code, ...rest } = p;
    // $set code so products seeded earlier (without a code) get one too
    await col.updateOne({ slug: p.slug }, { $setOnInsert: rest, $set: { code } }, { upsert: true });
  }
  await client.db(process.env.MONGODB_DB || "panjabi_ghor").collection("orders").createIndex({ orderNo: 1 }, { unique: true });
  console.log(`Seeded ${SEED_PRODUCTS.length} products (existing ones were left unchanged).`);
  await client.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
