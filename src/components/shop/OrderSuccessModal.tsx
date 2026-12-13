"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { taka } from "@/lib/utils";

export default function OrderSuccessModal({ orderNo, total, phone, onClose }: { orderNo: string; total: number; phone: string; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="order-done-title">
      <div className="absolute inset-0 bg-pg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <div className="pg-card relative w-full max-w-md animate-[pop_.35s_ease-out] p-7 text-center">
        <div className="bg-pg-green mx-auto grid h-20 w-20 place-items-center rounded-full text-white shadow-pg-lift">
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 id="order-done-title" className="font-display mt-5 text-2xl font-bold">Order successfully completed!</h2>
        <p className="mt-2 text-pg-muted">Thank you. Our team will call <strong className="text-pg-ink">{phone}</strong> to confirm your delivery.</p>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-pg-green-50 p-3"><dt className="text-pg-muted">Order number</dt><dd className="font-bold text-pg-green-800">{orderNo}</dd></div>
          <div className="rounded-xl bg-pg-green-50 p-3"><dt className="text-pg-muted">Total (COD)</dt><dd className="font-bold text-pg-green-800">{taka(total)}</dd></div>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button ref={btn} onClick={onClose} className="pg-btn pg-btn-green flex-1">Track my order</button>
          <Link href="/shop" className="pg-btn flex-1 border border-pg-line bg-white">Continue shopping</Link>
        </div>
      </div>
    </div>
  );
}