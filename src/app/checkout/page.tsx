

import { redirect } from "next/navigation";

// The order form now lives on /track-order, so old links keep working.
export default function Checkout() {
  redirect("/track-order");
}