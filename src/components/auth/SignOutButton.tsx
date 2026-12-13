"use client";

import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";

export default function SignOutButton() {
  const router = useRouter();
  return (
    <button className="pg-btn border border-pg-line bg-white" onClick={async () => { await signOut(); router.push("/"); router.refresh(); }}>Log out</button>
  );
}
