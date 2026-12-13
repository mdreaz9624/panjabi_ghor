import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-pg-gradient font-display text-7xl font-bold">404</p>
      <h1 className="font-display mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-pg-muted">The page you are looking for does not exist or was moved.</p>
      <Link href="/" className="pg-btn pg-btn-green mt-6">Back to home</Link>
    </div>
  );
}
