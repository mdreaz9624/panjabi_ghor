"use client";

import { Button } from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn, signUp } from "@/lib/auth-client";

export default function AuthForm({ mode, next = "/account" }: { mode: "signin" | "signup"; next?: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const up = mode === "signup";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/account";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(""); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    const { error } = up
      ? await signUp.email({ name: String(f.get("name")), email, password })
      : await signIn.email({ email, password });
    if (error) { setError(error.message ?? "Something went wrong. Please try again."); setBusy(false); return; }
    router.push(safeNext);
    router.refresh();
  }

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-5xl items-stretch gap-0 px-4 py-10 md:grid-cols-2">
      <div className="bg-pg-brand hidden flex-col justify-end rounded-l-3xl p-10 text-white md:flex">
        <h2 className="font-display text-4xl font-bold leading-tight">We believe<br />in quality.</h2>
        <p className="mt-3 max-w-xs text-white/85">Sign in to track orders, save your wishlist and check out faster.</p>
      </div>
      <form onSubmit={submit} className="pg-card space-y-4 p-6 sm:p-9 md:rounded-l-none">
        <h1 className="font-display text-2xl font-bold">{up ? "Create your account" : "Welcome back"}</h1>
        {up && <div><label className="pg-label" htmlFor="name">Full name</label><input id="name" name="name" required minLength={2} autoComplete="name" className="pg-input" /></div>}
        <div><label className="pg-label" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="pg-input" /></div>
        <div><label className="pg-label" htmlFor="password">Password {up && <span className="font-normal">(min 8 characters)</span>}</label><input id="password" name="password" type="password" required minLength={8} autoComplete={up ? "new-password" : "current-password"} className="pg-input" /></div>
        {error && <p role="alert" className="rounded-xl bg-pg-red-50 px-4 py-3 text-sm font-medium text-pg-red-700">{error}</p>}
        <Button type="submit" isDisabled={busy} className="pg-btn pg-btn-green w-full">{busy ? "Please wait..." : up ? "Create account" : "Sign in"}</Button>
        {process.env.NEXT_PUBLIC_GOOGLE_ENABLED === "true" && (
          <button type="button" onClick={() => signIn.social({ provider: "google", callbackURL: safeNext })} className="pg-btn w-full border border-pg-line bg-white">Continue with Google</button>
        )}
        <p className="text-center text-sm text-pg-muted">
          {up ? "Already have an account?" : "New to Panjabi Ghor?"}{" "}
          <Link href={up ? "/auth/signin" : "/auth/signup"} className="font-semibold text-pg-green-700 hover:underline">{up ? "Sign in" : "Create an account"}</Link>
        </p>
      </form>
    </div>
  );
}
