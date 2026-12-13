import Link from "next/link";

export default function SectionHeading({ eyebrow, title, accent, href, linkLabel = "View all" }: { eyebrow?: string; title: string; accent?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[.25em] text-pg-red-600">{eyebrow}</p>}
        <h2 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
          {title} {accent && <span className="text-pg-gradient">{accent}</span>}
        </h2>
      </div>
      {href && <Link href={href} className="shrink-0 text-sm font-semibold text-pg-green-700 hover:underline">{linkLabel} →</Link>}
    </div>
  );
}
